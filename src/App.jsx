// Contact form posts to the site's own /api/contact (VITE_FORM_ENDPOINT build override)
import { useEffect, useMemo, useState } from 'react'
import { profile, about, works, lab, services } from './data.js'

const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || '/api/contact'
const EMAIL = import.meta.env.VITE_CONTACT_EMAIL

const iconPaths = {
  arrow: <><path d="M5 19 19 5"/><path d="M8 5h11v11"/></>,
  close: <><path d="m6 6 12 12M18 6 6 18"/></>,
  arrowRight: <><path d="M4 12h15"/><path d="m13 5 7 7-7 7"/></>,
  sparkle: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/></>,
  grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
  code: <><path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16"/></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
  compass: <><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/></>,
}
function Icon({ name, size=18, className='' }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{iconPaths[name]}</svg>
}
function Reveal({ children, className='' }) {
  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal:not(.is-visible)')
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target) }
    }), { threshold: .12 })
    nodes.forEach(node => observer.observe(node))
    return () => observer.disconnect()
  }, [])
  return <div className={`reveal ${className}`}>{children}</div>
}
const categories = [
  { id: 'all', label: 'All work' },
  { id: 'app', label: 'App' },
  { id: 'web', label: 'Web' },
  { id: 'solution', label: 'Solution' },
]
// Cloudflare Pages serves index.html for unknown paths (no 404.html), so /profile works on reload.
function usePath() {
  const [path, setPath] = useState(() => window.location.pathname)
  useEffect(() => {
    const sync = () => setPath(window.location.pathname)
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])
  return path
}
function navigate(e, href) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
  e.preventDefault()
  if (href !== window.location.pathname + window.location.hash) window.history.pushState(null, '', href)
  window.dispatchEvent(new PopStateEvent('popstate'))
  const id = href.split('#')[1]
  requestAnimationFrame(() => requestAnimationFrame(() => {
    const target = id && document.getElementById(id)
    if (target) target.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }))
}
function Link({ href, onClick, ...props }) {
  return <a href={href} onClick={e => { onClick?.(e); navigate(e, href) }} {...props}/>
}
const navItems = [['/#work','Works'],['/#approach','Approach'],['/#playground','Playground'],['/profile','Profile'],['/#contact','Contact']]
function Header({ path }) {
  const [menuOpen, setMenuOpen] = useState(false)
  return <header className="site-header">
    <Link className="brand" href="/" aria-label="CC Digital Studio home"><span className="brand-mark">C.</span><span>CC<span className="brand-slash">/</span> DIGITAL STUDIO</span></Link>
    <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation"><Icon name={menuOpen ? 'close' : 'menu'} /></button>
    <nav className={menuOpen ? 'nav is-open' : 'nav'}>
      {navItems.map(([href,label]) => <Link key={href} href={href} aria-current={href === path ? 'page' : undefined} onClick={() => setMenuOpen(false)}>{label}</Link>)}
      <span className="availability"><i/> Open to opportunities</span>
    </nav>
  </header>
}
function ProjectVisual({ work }) {
  return <div className={`project-visual visual-${work.visual || 'abstract'}`}>
    <div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/>
    <div className="visual-glow"/>
    <div className="visual-window">
      <div className="window-top"><span/><span/><span/><b>{work.short || work.title}</b></div>
      <div className="window-content">
        <span className="window-kicker">{work.visualLabel || 'DIGITAL PRODUCT'}</span>
        <strong>{work.visualTitle || work.title}</strong>
        <span className="window-sub">{work.visualSub || 'Designed with intention.'}</span>
        <div className="window-bars"><i/><i/><i/></div>
      </div>
    </div>
    <span className="visual-index">{work.index || '01'}</span>
    <span className="visual-corner"><Icon name="arrow" size={18}/></span>
  </div>
}
function WorkCard({ work, onOpen }) {
  return <article className="work-card">
    <button className="work-card-button" onClick={() => onOpen(work)} aria-label={`View ${work.title} project details`}>
      <ProjectVisual work={work}/>
      <div className="work-meta">
        <div><span className="work-type">{work.categories.map(c => c.toUpperCase()).join(' / ')}</span><h3>{work.title}</h3><p>{work.role}</p></div>
        <span className="card-arrow"><Icon name="arrow" size={19}/></span>
      </div>
    </button>
    {work.links?.length > 0 && (
      <div className="work-card-links">
        {work.links.map(link => (
          <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
            {link.label}<Icon name="arrow" size={12}/>
          </a>
        ))}
      </div>
    )}
  </article>
}
function ProjectDialog({ work, onClose }) {
  useEffect(() => {
    if (!work) return
    const close = e => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', close)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', close); document.body.style.overflow = '' }
  }, [work, onClose])
  if (!work) return null
  return <div className="dialog-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}>
    <section className="project-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
      <button className="dialog-close" onClick={onClose} aria-label="Close project details"><Icon name="close"/></button>
      <div className="dialog-scroll">
        <ProjectVisual work={work}/>
        <div className="dialog-body">
          <span className="eyebrow">{work.categories.join(' / ')} · {work.status}</span>
          <h2 id="dialog-title">{work.title}</h2><p className="dialog-role">{work.role}</p>
          <p className="dialog-summary">{work.summary}</p>
          {work.highlights?.length > 0 && <div className="dialog-highlights"><h3>Project focus</h3><ul>{work.highlights.map(x => <li key={x}>{x}</li>)}</ul></div>}
          <div className="tag-list">{work.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        </div>
      </div>
      <div className="dialog-footer">
        <span className="dialog-footer-label">Visit project</span>
        <div className="dialog-links">{work.links.map(link => <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label}<Icon name="arrow" size={15}/></a>)}</div>
      </div>
    </section>
  </div>
}
function ContactForm() {
  const [state, setState] = useState('idle')
  const submit = async e => {
    e.preventDefault()
    const form = e.currentTarget, data = new FormData(form)
    if (data.get('_gotcha')) return
    if (!ENDPOINT) { setState('error'); return }
    setState('sending')
    try {
      const payload = {
        name: String(data.get('name') || '').trim(),
        email: String(data.get('email') || '').trim(),
        service: String(data.get('service') || '').trim(),
        message: String(data.get('message') || '').trim(),
        gotcha: String(data.get('_gotcha') || ''),
        _subject: `【My Portfolio 洽詢】${String(data.get('service') || '一般')} · ${String(data.get('name') || '').trim()}`,
        _replyto: String(data.get('email') || '').trim(),
        _template: 'table',
        _captcha: 'false',
      }
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error()
      const body = await res.json().catch(() => ({}))
      if (body && (body.success === 'false' || body.success === false || body.ok === false)) throw new Error()
      form.reset(); setState('done')
    } catch { setState('error') }
  }
  return <form className="contact-form" onSubmit={submit}>
    <input className="honeypot" name="_gotcha" tabIndex="-1" autoComplete="off"/>
    <input type="hidden" name="_subject" value="Portfolio contact"/>
    <label>Name<input name="name" required placeholder="Your name"/></label>
    <label>Email<input name="email" type="email" required placeholder="you@example.com"/></label>
    <fieldset><legend>What would you like to talk about?</legend><div className="service-options">{services.map((service,i)=><label key={service}><input type="radio" name="service" value={service} required={i===0}/><span>{service}</span></label>)}</div></fieldset>
    <label>Message<textarea name="message" rows="4" required placeholder="Tell me a little about your idea…"/></label>
    <div className="form-bottom"><button className="button button-dark" disabled={state==='sending'}>{state==='sending'?'Sending…':'Send a message'}<Icon name="arrowRight" size={17}/></button><span role="status">{state==='done'?'Message received — thank you.':state==='error'?'Form unavailable. Please use email instead.':''}</span></div>
  </form>
}
function ProfilePage() {
  return <main id="top" className="profile-page">
    <section className="profile-hero section-shell">
      <div className="hero-topline"><span className="eyebrow"><i/> PROFILE / 關於 CC</span><span className="hero-coordinate">FROM IDEA TO LAUNCH</span></div>
      <div className="profile-hero-main">
        <div>
          <p className="profile-roles-line">{about.roles.join(' · ')}</p>
          <h1>From first idea<br/><em>to final launch</em><span className="lime-dot">.</span></h1>
          <p className="profile-lead">{about.lead}</p>
          <div className="hero-actions"><Link className="button button-dark" href="/#contact">和我聊聊你的專案 <Icon name="arrowRight" size={17}/></Link><Link className="text-link" href="/#work">看看作品 <Icon name="arrow" size={15}/></Link></div>
        </div>
        <aside className="profile-card" aria-label="Profile summary">
          <div className="profile-card-top"><span className="profile-monogram">CC</span><span className="availability"><i/> Available</span></div>
          <h2>CC</h2><p className="profile-card-title">{about.title}</p>
          <dl>{about.facts.map(([k,v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <div className="profile-card-links">
            {about.links.slice(0,2).map(l => <a key={l.label} href={l.href} target="_blank" rel="noreferrer">{l.label}<Icon name="arrow" size={12}/></a>)}
            <Link href="/#contact">Contact<Icon name="arrow" size={12}/></Link>
          </div>
        </aside>
      </div>
    </section>
    <section className="approach-section">
      <div className="section-shell">
        <div className="section-heading approach-heading"><div><span className="eyebrow">01 / WHAT I DO</span><h2>One person,<br/><em>four hats.</em></h2></div><p>設計師、規劃者、專案經理與專案設計——不同角色之間不用層層轉譯，想法到成品的距離就更短。</p></div>
        <div className="approach-grid">{about.hats.map((h,i) => <Reveal key={h.title} className="approach-item"><span className="approach-number">0{i+1}</span><div className="approach-icon"><Icon name={h.icon} size={22}/></div><h3>{h.title}</h3><p>{h.desc}</p></Reveal>)}</div>
      </div>
    </section>
    <section className="profile-section section-shell">
      <div className="section-heading"><div><span className="eyebrow">02 / END TO END</span><h2>From consulting<br/><em>to execution.</em></h2></div><p>從第一次對話到正式上線，每個階段都有清楚的產出。你可以全程委託，也可以只找我負責其中一段。</p></div>
      <ol className="process-list">{about.process.map((p,i) => <li key={p.phase} className="process-item"><span className="lab-number">0{i+1}</span><span className="process-phase">{p.phase}</span><div><h3>{p.title}</h3><p>{p.desc}</p></div></li>)}</ol>
    </section>
    <section className="profile-section profile-section-tight section-shell">
      <div className="section-heading"><div><span className="eyebrow">03 / WAYS TO WORK</span><h2>Advise,<br/><em>or deliver.</em></h2></div><p>依你的團隊現況選擇合作方式；專案進行中也可以隨時調整。</p></div>
      <div className="mode-grid">{about.modes.map(m => <article key={m.name} className={`mode-card mode-${m.name.toLowerCase()}`}><span className="eyebrow">{m.name}</span><h3>{m.title}</h3><p>{m.fit}</p><ul>{m.items.map(x => <li key={x}>{x}</li>)}</ul></article>)}</div>
    </section>
    <section className="profile-section profile-section-tight section-shell">
      <div className="profile-split">
        <div><span className="eyebrow">04 / TOOLKIT</span><h3 className="profile-subhead">常用的方法與工具</h3><div className="tag-list">{about.toolkit.map(t => <span key={t}>{t}</span>)}</div></div>
        <div><span className="eyebrow">05 / FIND ME ONLINE</span><h3 className="profile-subhead">更多關於我</h3>
          <div className="lab-list">{about.links.map((l,i) => <a className="lab-item" href={l.href} target="_blank" rel="noreferrer" key={l.label}><span className="lab-number">0{i+1}</span><div><h3>{l.label}</h3><p>{l.desc}</p></div><span className="lab-status">{l.href.replace(/^https?:\/\//,'')}</span><Icon name="arrow" size={19}/></a>)}</div>
        </div>
      </div>
    </section>
    <section className="contact-section"><div className="section-shell profile-cta">
      <div className="contact-copy"><span className="eyebrow">06 / LET’S WORK TOGETHER</span><h2>Got a project?<br/><em>Let’s talk.</em></h2><p>不論是還在發想階段的點子，或是需要有人接手推進的專案，都歡迎留下需求，我會盡快回覆你。</p></div>
      <Link className="button button-dark" href="/#contact">前往聯絡表單 <Icon name="arrowRight" size={17}/></Link>
    </div></section>
  </main>
}
export default function App() {
  const path = usePath()
  const isProfile = path.replace(/\/+$/, '') === '/profile'
  useEffect(() => {
    document.title = isProfile ? 'Profile — CC, Senior UI/UX Designer' : 'CC — Independent Digital Designer & Developer'
  }, [isProfile])
  return <>
    <Header path={isProfile ? '/profile' : path}/>
    {isProfile ? <ProfilePage/> : <HomePage/>}
    <footer className="site-footer section-shell"><Link className="brand" href="/"><span className="brand-mark">C.</span><span>CC<span className="brand-slash">/</span> DIGITAL STUDIO</span></Link><span>DESIGNED & BUILT WITH INTENTION.</span><div>{profile.social.filter(s=>!s.href.includes('your-account')).map(s=><a key={s.label} href={s.href} target="_blank" rel="noreferrer">{s.label}<Icon name="arrow" size={12}/></a>)}<span>© {new Date().getFullYear()} CC</span></div></footer>
  </>
}
function HomePage() {
  const [filter, setFilter] = useState('all')
  const [activeWork, setActiveWork] = useState(null)
  const filtered = useMemo(() => filter === 'all' ? works : works.filter(w => w.categories.includes(filter)), [filter])
  return <>
    <main id="top">
      <section className="hero section-shell">
        <div className="hero-topline"><span className="eyebrow"><i/> INDEPENDENT DESIGNER & DEVELOPER</span><span className="hero-coordinate">25°02' N / 121°30' E</span></div>
        <div className="hero-main">
          <div className="hero-copy">
            <p className="hero-pretitle">THINK / DESIGN / BUILD</p>
            <h1>Ideas into<br/><em>digital</em> reality<span className="lime-dot">.</span></h1>
            <p className="hero-description">{profile.tagline || 'I turn thoughtful ideas into useful, considered digital products — from the first sketch to the final line of code.'}</p>
            <div className="hero-actions"><a className="button button-dark" href="#work">Explore selected work <Icon name="arrowRight" size={17}/></a><a className="text-link" href="#contact">Let’s talk <Icon name="arrow" size={15}/></a></div>
          </div>
          <div className="hero-art" aria-label="Abstract graphic representing design and code">
            <div className="art-ring ring-a"/><div className="art-ring ring-b"/><div className="art-ring ring-c"/>
            <div className="art-core"><span>DESIGN</span><b>×</b><span>CODE</span></div>
            <span className="art-label label-a">01 — THINK</span><span className="art-label label-b">02 — MAKE</span><span className="art-label label-c">03 — SHIP</span>
            <span className="art-cross cross-a">＋</span><span className="art-cross cross-b">＋</span>
          </div>
        </div>
        <div className="hero-bottom"><span>PRODUCT THINKING · UI/UX · FRONTEND</span><a href="#work">SCROLL TO EXPLORE <span>↓</span></a><span>PORTFOLIO / 2026—</span></div>
      </section>
      <section className="work-section section-shell" id="work">
        <div className="section-heading"><div><span className="eyebrow">01 / SELECTED WORK</span><h2>Things I’ve<br/><em>made real.</em></h2></div><p>A collection of digital products, interfaces and systems — each shaped from a question into something people can use.</p></div>
        <div className="filter-row" role="group" aria-label="Filter projects">{categories.map(c=><button key={c.id} className={filter===c.id?'filter active':'filter'} onClick={()=>setFilter(c.id)}>{c.label}<span>{c.id==='all'?works.length:works.filter(w=>w.categories.includes(c.id)).length.toString().padStart(2,'0')}</span></button>)}</div>
        <div className="work-grid">{filtered.map((work,i)=><Reveal key={work.id} className={`work-reveal reveal-delay-${i%3}`}><WorkCard work={work} onOpen={setActiveWork}/></Reveal>)}</div>
      </section>
      <section className="approach-section" id="approach">
        <div className="section-shell approach-inner">
          <div className="section-heading approach-heading"><div><span className="eyebrow">02 / HOW I THINK</span><h2>Beyond pixels.<br/><em>Beyond code.</em></h2></div><p>Good digital work is not just how it looks. It is how clearly it solves a problem, how naturally it works, and how well it holds together.</p></div>
          <div className="approach-grid">
            {[['01','Product thinking','Understand the why before deciding what to build.','sparkle'],['02','UI / UX design','Shape clear journeys, thoughtful interfaces and reusable systems.','grid'],['03','Frontend engineering','Turn design intent into responsive, accessible experiences.','code'],['04','Digital solutions','Connect tools, data and services into working products.','layers']].map(([n,title,desc,icon])=><Reveal key={n} className="approach-item"><span className="approach-number">{n}</span><div className="approach-icon"><Icon name={icon} size={22}/></div><h3>{title}</h3><p>{desc}</p></Reveal>)}
          </div>
        </div>
      </section>
      <section className="playground-section section-shell" id="playground">
        <div className="section-heading"><div><span className="eyebrow">03 / PLAYGROUND</span><h2>Curiosity in<br/><em>progress.</em></h2></div><p>Small experiments, prototypes and ideas that deserve a place to grow.</p></div>
        <div className="lab-list">{lab.map((item,i)=><a className="lab-item" href={item.href} target="_blank" rel="noreferrer" key={item.title}><span className="lab-number">0{i+1}</span><div><h3>{item.title}</h3><p>{item.desc}</p></div><span className="lab-status">{item.status}</span><Icon name="arrow" size={19}/></a>)}</div>
      </section>
      <section className="contact-section" id="contact"><div className="section-shell contact-inner">
        <div className="contact-copy"><span className="eyebrow">04 / MAKE SOMETHING MATTER</span><h2>Have an idea?<br/><em>Let’s make it real.</em></h2><p>Have a product in mind, a problem to untangle, or simply want to exchange ideas? I’d love to hear about it.</p>{EMAIL&&<a className="contact-email" href={`mailto:${EMAIL}`}>{EMAIL}<Icon name="arrow" size={16}/></a>}</div>
        <ContactForm/>
      </div></section>
    </main>
    <ProjectDialog work={activeWork} onClose={()=>setActiveWork(null)}/>
  </>
}
