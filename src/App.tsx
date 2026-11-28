import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  FolderGit2,
  Github,
  Globe,
  Mail,
  MapPin,
  MonitorPlay,
  Send,
  Sparkles,
} from 'lucide-react';
import { COPY } from './data/i18n';
import { EXTRA_REPOS, Lang, PROJECTS } from './data/projects';
import { SectionHeader } from './components/SectionHeader';
import {
  CloudTransition,
  DanglingArmArt,
  HeroMascot,
  MascotLogoMark,
  MountainTransition,
  OceanFloorDecor,
  WaveTransition,
} from './components/BoyCoyArt';
import { ProjectMonitorScene } from './components/ProjectMockups';

const CONTACT_EMAIL = 'dropt1m.sup@gmail.com';
const GITHUB_URL = 'https://github.com/dropt1mx0';

export const App: React.FC = () => {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('dropt1m_lang');
    return saved === 'en' || saved === 'ru' ? saved : 'ru';
  });

  const [selectedIdx, setSelectedIdx] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  // Contact form state
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [senderMessage, setSenderMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [sending, setSending] = useState(false);
  const [letterSent, setLetterSent] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const t = COPY[lang];
  const activeProject = PROJECTS[selectedIdx];

  useEffect(() => {
    localStorage.setItem('dropt1m_lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        setScrollY(window.scrollY);
        rafId = 0;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const toggleLang = () => setLang((prev) => (prev === 'ru' ? 'en' : 'ru'));

  const prevProject = () =>
    setSelectedIdx((idx) => (idx - 1 + PROJECTS.length) % PROJECTS.length);

  const nextProject = () =>
    setSelectedIdx((idx) => (idx + 1) % PROJECTS.length);

  const selectAndScrollToMonitor = (idx: number) => {
    setSelectedIdx(idx);
    const el = document.getElementById('monitor-stage');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      const tmp = document.createElement('textarea');
      tmp.value = CONTACT_EMAIL;
      tmp.style.position = 'fixed';
      tmp.style.opacity = '0';
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand('copy');
      document.body.removeChild(tmp);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const handleSendLetter = async (e: React.FormEvent) => {
    e.preventDefault();
    const name = senderName.trim();
    const email = senderEmail.trim();
    const message = senderMessage.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !emailValid || !message) {
      setFormError(t.contact.validationErr);
      return;
    }

    setFormError('');
    setSending(true);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Portfolio inquiry from ${name}`,
          _template: 'table',
        }),
      });

      const payload = (await response.json().catch(() => null)) as
        | { success?: string | boolean }
        | null;

      if (!response.ok || payload?.success === 'false' || payload?.success === false) {
        throw new Error('FormSubmit rejected request');
      }

      setLetterSent(true);
    } catch {
      setFormError(t.contact.sendFailedErr);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="portfolio-root">
      {/* ============================================================
          BAND 1: HERO (#home)
         ============================================================ */}
      <section id="home" className="band band--hero">
        <SectionHeader activeSection="home" lang={lang} onToggleLang={toggleLang} />

        <div className="container">
          <div className="hero-grid">
            {/* Left Copy */}
            <div className="hero-copy">
              <h1 className="hero-title">{t.hero.greeting}</h1>
              <p className="hero-subtitle">{t.hero.subtitle}</p>

              <div className="hero-cta-row">
                <a href="#contact" className="hero-contact-link">
                  <span>{t.hero.cta}</span>
                  <span className="hero-contact-dot">
                    <ChevronRight size={14} strokeWidth={3} />
                  </span>
                </a>

                <div className="hero-handnote-wrap">
                  <svg width="34" height="24" viewBox="0 0 36 26" fill="none" aria-hidden="true">
                    <path
                      d="M32 22C19 22 9 16 6 4M6 4L1 10M6 4L13 8"
                      stroke="#2c2a29"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="hero-handnote">{t.hero.handNote}</span>
                </div>
              </div>
            </div>

            {/* Center Mascot */}
            <HeroMascot
              bubbleTop={t.hero.bubbleTop}
              bubbleBottom={t.hero.bubbleBottom}
              parallaxY={scrollY}
            />

            {/* Right Taped Stickers */}
            <div className="hero-stickers">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="sticker-tag sticker-tag--github"
              >
                <Github size={20} />
                <span>{t.hero.tagGithub}</span>
              </a>

              <a href="#projects" className="sticker-tag sticker-tag--sites">
                <span className="tape-strip tape-strip--top-right" />
                <Globe size={20} />
                <span>{t.hero.tagSites}</span>
              </a>

              <a href="#about" className="sticker-tag sticker-tag--lab">
                <span className="tape-strip tape-strip--top-left" />
                <span>{t.hero.tagLab}</span>
              </a>
            </div>
          </div>
        </div>

        <CloudTransition scrollY={scrollY} />
      </section>

      {/* ============================================================
          BAND 2: PROJECTS (#projects)
         ============================================================ */}
      <section id="projects" className="band band--projects">
        <SectionHeader activeSection="projects" lang={lang} onToggleLang={toggleLang} />

        <div className="container">
          <div className="projects-intro-head">
            <h2 className="section-heading">{t.projects.heading}</h2>
            <p className="section-subheading">{t.projects.subheading}</p>
          </div>

          {/* Boy-Coy Balloon-Suspended Monitor + Engineering Notes */}
          <div id="monitor-stage" className="showcase-stage">
            <div className="monitor-assembly">
              {/* Three floating dark balloons */}
              <svg
                className="balloons-cluster"
                viewBox="0 0 140 100"
                fill="none"
                aria-hidden="true"
              >
                <line x1="36" y1="54" x2="66" y2="96" stroke="#2c2a29" strokeWidth="2" />
                <line x1="70" y1="48" x2="70" y2="96" stroke="#2c2a29" strokeWidth="2" />
                <line x1="104" y1="54" x2="74" y2="96" stroke="#2c2a29" strokeWidth="2" />
                <ellipse cx="34" cy="34" rx="20" ry="24" fill="#3a3836" transform="rotate(-14 34 34)" />
                <ellipse cx="106" cy="34" rx="20" ry="24" fill="#3a3836" transform="rotate(14 106 34)" />
                <ellipse cx="70" cy="28" rx="22" ry="26" fill="#2c2a29" />
                <ellipse cx="62" cy="18" rx="4" ry="7" fill="#524f4c" opacity="0.6" />
              </svg>

              <div className="monitor-frame-wrap">
                <button
                  type="button"
                  className="monitor-arrow-btn monitor-arrow-btn--prev"
                  onClick={prevProject}
                  aria-label="Previous project"
                >
                  <ChevronLeft size={22} />
                </button>

                <div className="monitor-bezel">
                  <div className="monitor-seal">{activeProject.badgeText[lang]}</div>
                  <div className="monitor-screen">
                    <ProjectMonitorScene project={activeProject} />
                  </div>
                  <div className="monitor-chin-dots" aria-hidden="true">
                    {PROJECTS.map((p, idx) => (
                      <span key={p.id} className={idx === selectedIdx ? 'is-lit' : ''} />
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  className="monitor-arrow-btn monitor-arrow-btn--next"
                  onClick={nextProject}
                  aria-label="Next project"
                >
                  <ChevronRight size={22} />
                </button>
              </div>

              <div className="monitor-caption-box">
                <div className="monitor-caption-title">
                  {activeProject.index} · {activeProject.name} — {activeProject.category[lang]}
                </div>
                <p className="monitor-caption-desc">{activeProject.tagline[lang]}</p>

                <div className="monitor-actions">
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-pill btn-pill--lime"
                    >
                      <ExternalLink size={14} />
                      <span>{t.projects.openSite}</span>
                    </a>
                  )}
                  {activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-pill btn-pill--dark"
                    >
                      <Github size={14} />
                      <span>{t.projects.viewGithub}</span>
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Right column: Engineering Notes (homage to Boy-Coy reviews column) */}
            <aside className="monitor-notes-col" aria-label={t.projects.notesTitle}>
              <h3 className="notes-heading">{t.projects.notesTitle}</h3>
              <div className="notes-list">
                {activeProject.highlights[lang].map((item) => (
                  <div key={item} className="note-quote-row">
                    <span className="quote-mark">“</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="notes-stack-pills">
                {activeProject.stack.map((tech) => (
                  <span key={tech} className="stack-chip">
                    {tech}
                  </span>
                ))}
              </div>
            </aside>
          </div>

          {/* All Featured Sites & Projects Grid */}
          <div className="projects-grid-header">
            <h3 className="projects-grid-title">{t.projects.allSitesLabel}</h3>
          </div>

          <div className="projects-grid">
            {PROJECTS.map((proj, idx) => {
              const isSelected = idx === selectedIdx;
              const isWide = PROJECTS.length % 2 === 1 && idx === PROJECTS.length - 1;
              return (
                <article
                  key={proj.id}
                  className={`project-card ${isSelected ? 'is-selected' : ''} ${
                    isWide ? 'project-card--wide' : ''
                  }`}
                >
                  <button
                    type="button"
                    className="project-card-thumb"
                    onClick={() => selectAndScrollToMonitor(idx)}
                    aria-label={`${proj.name} preview`}
                  >
                    <img
                      src={proj.screenshot}
                      alt={`${proj.name} preview`}
                    />
                  </button>

                  <div className="project-card-body">
                    <div>
                      <div className="project-card-top">
                        <span className="project-index">{proj.index}</span>
                        <span className="project-cat">{proj.category[lang]}</span>
                      </div>
                      <h4 className="project-card-name" style={{ marginTop: 12 }}>
                        {proj.name}
                      </h4>
                      <p className="project-card-desc" style={{ marginTop: 8 }}>
                        {proj.description[lang]}
                      </p>
                    </div>

                    <div>
                      <div className="project-card-stack">
                        {proj.stack.map((tech) => (
                          <span key={tech} className="stack-chip">
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="project-card-actions" style={{ marginTop: 14 }}>
                        {proj.liveUrl && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-pill btn-pill--coral"
                          >
                            <ExternalLink size={14} />
                            <span>{t.projects.openSite}</span>
                          </a>
                        )}
                        {proj.githubUrl && (
                          <a
                            href={proj.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-pill btn-pill--dark"
                          >
                            <Github size={14} />
                            <span>{t.projects.viewGithub}</span>
                          </a>
                        )}
                        <button
                          type="button"
                          className="btn-pill btn-pill--outline"
                          onClick={() => selectAndScrollToMonitor(idx)}
                        >
                          <MonitorPlay size={14} />
                          <span>
                            {isSelected ? t.projects.activeInMonitor : t.projects.loadInMonitor}
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Bonus Open Source Repos from github.com/dropt1mx0 */}
          <div className="more-oss-box">
            <div className="more-oss-head">
              <div>
                <h4>{t.projects.moreOssTitle}</h4>
                <p>{t.projects.moreOssSub}</p>
              </div>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill btn-pill--dark"
              >
                <FolderGit2 size={14} />
                <span>{t.projects.allReposBtn}</span>
                <ArrowUpRight size={14} />
              </a>
            </div>

            <div className="more-oss-grid">
              {EXTRA_REPOS.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="oss-mini-card"
                >
                  <div className="oss-mini-top">
                    <span>{repo.name}</span>
                    <ArrowUpRight size={15} />
                  </div>
                  <div className="oss-mini-lang">{repo.lang}</div>
                  <p>{repo.description[lang]}</p>
                </a>
              ))}
            </div>
          </div>
        </div>

        <MountainTransition scrollY={scrollY} />
      </section>

      {/* ============================================================
          BAND 3: ABOUT (#about)
         ============================================================ */}
      <section id="about" className="band band--about">
        <SectionHeader activeSection="about" lang={lang} onToggleLang={toggleLang} />

        <div className="about-top-art">
          <DanglingArmArt />
        </div>

        <div className="container">
          <div className="about-grid">
            <div>
              <h2 className="section-heading">{t.about.heading}</h2>
              <p className="about-lead">{t.about.lead}</p>
              <p className="about-body">{t.about.body}</p>

              <h3 className="stack-title">{t.about.stackTitle}</h3>
              <div className="stack-grid">
                {t.about.stacks.map((group) => (
                  <div key={group.title} className="stack-box">
                    <h5>{group.title}</h5>
                    <p>{group.items}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="polaroid-wrap">
              <div className="polaroid-card">
                <span className="polaroid-tape polaroid-tape--left" />
                <span className="polaroid-tape polaroid-tape--right" />
                <div className="polaroid-photo">
                  <MascotLogoMark size={92} />
                  <span className="polaroid-handle">@dropt1mx0</span>
                </div>
                <div className="polaroid-caption">{t.about.polaroidCaption}</div>
                <div className="polaroid-sub">{t.about.polaroidSub}</div>
              </div>

              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill btn-pill--dark"
              >
                <Github size={15} />
                <span>{t.about.githubCta}</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>

        <WaveTransition scrollY={scrollY} />
      </section>

      {/* ============================================================
          BAND 4: CONTACT (#contact)
         ============================================================ */}
      <section id="contact" className="band band--contact">
        <OceanFloorDecor />
        <SectionHeader
          activeSection="contact"
          lang={lang}
          onToggleLang={toggleLang}
          variant="light"
        />

        <div className="container">
          <div className="contact-grid">
            {/* Iconic Airmail Envelope Letter Form */}
            <div className="envelope-wrapper">
              <div className="envelope-flap-back" aria-hidden="true" />
              <div className="envelope-body">
                <div className="envelope-inner">
                  <div className="letter-sheet">
                    {letterSent ? (
                      <div className="letter-sent-box">
                        <h4>{t.contact.sentTitle}</h4>
                        <p>{t.contact.sentHint}</p>
                        <button
                          type="button"
                          className="btn-pill btn-pill--dark"
                          onClick={() => {
                            setLetterSent(false);
                            setSenderMessage('');
                          }}
                        >
                          {t.contact.resetBtn}
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleSendLetter} noValidate>
                        <h3 className="letter-title">{t.contact.letterTitle}</h3>
                        <div className="letter-sentence">
                          <span>{t.contact.letterPart1}</span>
                          <input
                            type="text"
                            className="letter-inline-input"
                            placeholder={t.contact.namePlaceholder}
                            value={senderName}
                            onChange={(e) => setSenderName(e.target.value)}
                            aria-label="Your name"
                          />
                          <span>{t.contact.letterPart2}</span>
                          <input
                            type="email"
                            className="letter-inline-input"
                            placeholder={t.contact.emailPlaceholder}
                            value={senderEmail}
                            onChange={(e) => setSenderEmail(e.target.value)}
                            aria-label="Your email"
                          />
                          <span>{t.contact.letterPart3}</span>
                        </div>

                        <textarea
                          className="letter-textarea"
                          placeholder={t.contact.msgPlaceholder}
                          value={senderMessage}
                          onChange={(e) => setSenderMessage(e.target.value)}
                          aria-label="Message"
                        />

                        {formError && <p className="letter-error">{formError}</p>}

                        <div className="letter-submit-row">
                          <button
                            type="submit"
                            className="letter-send-btn"
                            disabled={sending}
                          >
                            <Send size={15} />
                            <span>{sending ? t.contact.sendingBtn : t.contact.sendBtn}</span>
                          </button>
                        </div>
                      </form>
                    )}
                  </div>

                  <div className="envelope-bottom-meta">
                    <span className="airmail-badge">AIRMAIL</span>
                    <div className="postal-seal" aria-hidden="true">
                      <span>DROPT1M</span>
                      <span>POSTAL</span>
                      <span>★ 2026 ★</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Info & Quick Project Links */}
            <div className="contact-info-col">
              <h2>{t.contact.heading}</h2>
              <p className="contact-intro">{t.contact.intro}</p>

              <div className="contact-list">
                <div className="contact-row">
                  <Mail size={17} />
                  <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                  <button
                    type="button"
                    className="copy-email-btn"
                    onClick={handleCopyEmail}
                  >
                    {copiedEmail ? <Check size={12} /> : <Copy size={12} />}
                    <span>{copiedEmail ? t.contact.copied : t.contact.copyEmail}</span>
                  </button>
                </div>

                <div className="contact-row">
                  <Github size={17} />
                  <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                    github.com/dropt1mx0
                  </a>
                </div>

                <div className="contact-row">
                  <MapPin size={17} />
                  <span>{t.contact.location}</span>
                </div>

                <div className="contact-row">
                  <Sparkles size={17} />
                  <span>{t.contact.availability}</span>
                </div>
              </div>

              <h3 className="contact-links-title">{t.contact.linksTitle}</h3>
              <div className="contact-links-grid">
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link-item"
                >
                  <Github size={15} />
                  <span>GitHub</span>
                </a>
                {PROJECTS.map((proj) => (
                  <a
                    key={proj.id}
                    href={proj.liveUrl || proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link-item"
                  >
                    <ExternalLink size={15} />
                    <span>{proj.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <footer className="site-footer">{t.contact.footer}</footer>
      </section>
    </div>
  );
};

export default App;
