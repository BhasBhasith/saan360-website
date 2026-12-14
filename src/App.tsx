import { FormEvent, useEffect, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import {
  Activity, ArrowRight, BadgeCheck, BarChart3, Bell, CalendarDays, Camera,
  Check, ChevronRight, CircleUserRound, Contact as ContactIcon, Globe2, Headphones, Mail,
  MapPin, Megaphone, Menu, MessageCircle, MessageSquareText, Network, Package, Search,
  Send, ShoppingBag, Sparkles, TrendingUp, UsersRound, Phone, X,
} from 'lucide-react'
import { companyConfig } from './config'
import { enquiryOptions, products, solutionSections, verticals } from './data'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname])
  return null
}

function ScrollReveal() {
  const { pathname } = useLocation()
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('.reveal-on-scroll:not(.is-visible)')
    const showAll = () => elements.forEach((element) => element.classList.add('is-visible'))

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      showAll()
      return
    }

    document.documentElement.classList.add('motion-ready')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.14, rootMargin: '0px 0px -36px 0px' })

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [pathname])
  return null
}

function Header() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const close = () => setOpen(false)
  const darkHero = !scrolled && (pathname === '/' || pathname === '/solutions')
  return (
    <header className={`header ${scrolled ? 'header-scrolled' : ''} ${darkHero ? 'header-dark' : ''}`}>
      <div className="container nav">
        <Link className="brand" to="/" aria-label="Saan360 home" onClick={close}>
          <img src="/logo/LOGO-transparent.png" alt="Saan360 - A Complete Business Solution" />
        </Link>
        <button className="menu-button" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav className={`nav-links ${open ? 'nav-open' : ''}`} aria-label="Main navigation">
          <NavLink to="/" onClick={close}>Home</NavLink>
          <NavLink to="/about" onClick={close}>About Us</NavLink>
          <NavLink to="/solutions" onClick={close}>Products &amp; Services</NavLink>
          <NavLink to="/contact" onClick={close}>Contact Us</NavLink>
          <Link className="nav-cta" to="/contact" onClick={close}>Get in Touch <ArrowRight size={17} /></Link>
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <img className="footer-logo" src="/logo/LOGO-transparent.png" alt="Saan360" />
          <p>Integrated business solutions that connect operations, people, customers and digital growth.</p>
          <div className="socials">
            <a href={companyConfig.socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Network /></a>
            <a href={companyConfig.socialLinks.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><Globe2 /></a>
            <a href={companyConfig.socialLinks.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Camera /></a>
          </div>
        </div>
        <div>
          <h3>Quick Links</h3>
          <Link to="/">Home</Link><Link to="/about">About Us</Link><Link to="/solutions">Products &amp; Services</Link><Link to="/contact">Contact Us</Link>
        </div>
        <div>
          <h3>Our Solutions</h3>
          {products.map((item) => <Link key={item.name} to="/solutions">{item.name}</Link>)}
          <Link to="/solutions">Business Intelligence &amp; Analytics</Link>
        </div>
        <div>
          <h3>Contact Information</h3>
          <p><Phone /> <span>{companyConfig.phone}</span></p>
          <p><Mail /> <span>{companyConfig.email}</span></p>
          <p><MapPin /> <span>{companyConfig.address}</span></p>
        </div>
      </div>
      <div className="container copyright">© 2026 Saan360. All Rights Reserved.</div>
    </footer>
  )
}

function WhatsAppButton() {
  const url = `https://wa.me/${companyConfig.whatsappNumber}?text=${encodeURIComponent(companyConfig.whatsappMessage)}`
  return <a className="whatsapp" href={url} target="_blank" rel="noreferrer" aria-label="Chat with Saan360 on WhatsApp"><MessageCircle /></a>
}

function ProductScene({ id }: { id: (typeof products)[number]['id'] }) {
  if (id === 'business-system') {
    return (
      <div className="scene-frame business-scene">
        <div className="scene-topbar"><span className="scene-brand-mark">S</span><span>Business overview</span><i>LIVE</i></div>
        <div className="scene-stat-grid">
          <div><small>Sales</small><strong className="skeleton-line line-long" /><span className="stat-trend"><TrendingUp /> On track</span></div>
          <div><small>Inventory</small><strong className="skeleton-line line-mid" /><span className="stat-dots"><b /><b /><b /></span></div>
          <div><small>Customers</small><strong className="skeleton-line line-short" /><span className="stat-bars"><b /><b /><b /><b /><b /></span></div>
        </div>
        <div className="scene-table">
          <div className="scene-table-heading"><span>Operations at a glance</span><span>Today <ChevronRight /></span></div>
          <div className="scene-table-row"><Package /><span>Stock movement</span><i className="scene-pill">Updated</i></div>
          <div className="scene-table-row"><ShoppingBag /><span>Sales activity</span><i className="scene-pill">On track</i></div>
          <div className="scene-table-row"><ContactIcon /><span>Customer records</span><i className="scene-pill">Synced</i></div>
        </div>
        <div className="scene-float scene-float-left"><BadgeCheck /> One connected system</div>
      </div>
    )
  }

  if (id === 'connect') {
    return (
      <div className="scene-frame connect-scene">
        <div className="channel-stack">
          <div className="channel-chip channel-whatsapp"><MessageCircle /><span>WhatsApp</span><i /></div>
          <div className="channel-chip channel-rcs"><MessageSquareText /><span>RCS</span><i /></div>
          <div className="channel-chip channel-sms"><Send /><span>SMS</span><i /></div>
          <div className="channel-lines"><span /><span /><span /></div>
        </div>
        <div className="chat-window">
          <div className="chat-head"><span className="chat-avatar"><CircleUserRound /></span><span><b>Your business</b><small>Customer care</small></span><Headphones /></div>
          <div className="chat-body">
            <span className="chat-time">TODAY · 10:42 AM</span>
            <div className="chat-bubble bubble-in">Hi! Is my order ready?</div>
            <div className="chat-bubble bubble-out">Hello Maya, it&apos;s ready for pickup. ✨</div>
            <div className="chat-delivered"><Check /> Delivered</div>
          </div>
          <div className="chat-input">Write a message <Send /></div>
        </div>
        <div className="scene-float scene-float-right"><Bell /> Message delivered</div>
      </div>
    )
  }

  if (id === 'digital') {
    return (
      <div className="scene-frame digital-scene">
        <div className="digital-panel">
          <div className="scene-topbar"><span className="scene-brand-mark digital-mark"><Sparkles /></span><span>Digital presence</span><i>LIVE</i></div>
          <div className="digital-summary"><span><small>Search visibility</small><b>Growing steadily</b></span><span className="digital-growth"><TrendingUp /> +24%</span></div>
          <div className="chart-area">
            <div className="chart-lines"><span /><span /><span /><span /></div>
            <svg viewBox="0 0 480 126" role="img" aria-label="Illustrative upward digital growth chart">
              <defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="currentColor" stopOpacity=".28" /><stop offset="1" stopColor="currentColor" stopOpacity="0" /></linearGradient></defs>
              <path className="chart-fill" d="M0 105 C45 95 55 78 94 87 S150 70 192 76 S250 48 294 62 S350 26 388 43 S442 14 480 18 V126 H0 Z" />
              <path className="chart-line" d="M0 105 C45 95 55 78 94 87 S150 70 192 76 S250 48 294 62 S350 26 388 43 S442 14 480 18" />
            </svg>
          </div>
          <div className="digital-channels"><span><Camera /> Social</span><span><Search /> Search</span><span><Megaphone /> Campaigns</span></div>
        </div>
        <div className="scene-float scene-float-left digital-float"><Sparkles /> Be seen. Be remembered.</div>
      </div>
    )
  }

  return (
    <div className="scene-frame people-scene">
      <div className="people-dashboard">
        <div className="scene-topbar"><span className="scene-brand-mark people-mark"><UsersRound /></span><span>People &amp; culture</span><i>TEAM</i></div>
        <div className="people-welcome"><div><small>YOUR WORKSPACE</small><b>A great day starts together.</b></div><div className="people-orbit-icon"><UsersRound /></div></div>
        <div className="people-feature-row">
          <div className="people-feature"><CalendarDays /><span><b>Attendance</b><small>Today&apos;s check-ins</small></span><BadgeCheck /></div>
          <div className="people-feature"><Activity /><span><b>Team pulse</b><small>People &amp; performance</small></span><TrendingUp /></div>
        </div>
        <div className="people-team"><div className="team-label">Your team <span>Meet your people <ArrowRight /></span></div>
          <div className="avatar-row"><span className="avatar avatar-one">A</span><span className="avatar avatar-two">M</span><span className="avatar avatar-three">R</span><span className="avatar avatar-four">S</span><span className="avatar avatar-more">+8</span></div>
        </div>
      </div>
      <div className="scene-float scene-float-right people-float"><CalendarDays /> People, in sync</div>
    </div>
  )
}

function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-grid container">
          <div className="hero-copy reveal-on-scroll">
            <div className="eyebrow"><span /> INTEGRATED BUSINESS SOLUTIONS</div>
            <h1><span>A Complete</span><em>Business Solution</em></h1>
            <p className="hero-tagline">One Business. Multiple Solutions.<br />Endless Possibilities.</p>
            <p>Bring operations, customers, communication and people together in one connected business ecosystem.</p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/solutions">Explore Our Solutions <ArrowRight size={18} /></Link>
              <Link className="button button-outline" to="/contact">Contact Us</Link>
            </div>
            <div className="hero-proof"><span className="proof-dot" /> Four powerful products <i /> One connected ecosystem</div>
          </div>
          <div className="hero-visual reveal-on-scroll" aria-label="Saan360 connected business ecosystem">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit orbit-three" />
            <div className="ecosystem">
              <div className="orbit-pulse pulse-one" />
              <div className="orbit-pulse pulse-two" />
              <div className="eco-core" aria-hidden="true">
                <div className="hub-rings"><span className="hub-ring hub-ring-one" /><span className="hub-ring hub-ring-two" /></div>
                <div className="hub-icon"><Network /></div>
                <span>ONE CONNECTED ECOSYSTEM</span>
              </div>
              {products.map((product, index) => {
                const Icon = product.icon
                return (
                  <div className={`eco-node eco-node-${index + 1}`} key={product.id} style={{ '--accent': product.accent } as React.CSSProperties}>
                    <Icon /><span>{product.name}</span><small>{product.eyebrow}</small>
                  </div>
                )
              })}
            </div>
            <div className="hero-orbit-caption">CONNECTED TO HELP YOU GROW <ArrowRight /></div>
          </div>
        </div>
      </section>

      <section className="section intro">
        <div className="container intro-grid">
          <div>
            <div className="section-label">THE SAAN360 ECOSYSTEM</div>
            <h2>Everything Your Business Needs.<br /><em>All in One Place.</em></h2>
          </div>
          <div className="intro-copy">
            <p>Saan360 helps businesses manage operations, customers, employees and digital communication through an integrated technology ecosystem.</p>
            <div className="benefit-list">
              {['Simplified business operations', 'Improved productivity', 'Better customer relationships', 'Digital growth', 'Centralized business management'].map((item) => (
                <span key={item}><Check /> {item}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section vertical-section">
        <div className="container">
          <div className="section-heading">
            <div><div className="section-label">OUR BUSINESS VERTICALS</div><h2>One Partner.<br /><em>Many Possibilities.</em></h2></div>
            <p>Purpose-built solutions that work independently—and perform even better together.</p>
          </div>
          <div className="vertical-grid">
            {verticals.map((item, index) => {
              const Icon = item.icon
              return (
                <article className="vertical-card" key={item.title}>
                  <span className="card-number">0{index + 1}</span>
                  <Icon />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <Link to="/solutions">Learn More <ChevronRight /></Link>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="story-section">
        <div className="container">
          <div className="section-heading story-heading">
            <div><div className="section-label">FOUR PRODUCTS. ONE ECOSYSTEM.</div><h2>Every essential system,<br /><em>working in harmony.</em></h2></div>
            <p>See how Saan360 brings the moving parts of your business together—so progress feels connected, not complicated.</p>
          </div>
          <div className="story-list">
            {products.map((product, index) => {
              const Icon = product.icon
              return (
                <article className={`story-row reveal-on-scroll ${index % 2 ? 'story-reverse' : ''}`} key={product.id} style={{ '--accent': product.accent, '--story-index': index } as React.CSSProperties}>
                  <div className="story-copy">
                    <div className="story-index">0{index + 1} <span /> {product.eyebrow}</div>
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <Link to="/solutions">Explore this solution <ArrowRight /></Link>
                  </div>
                  <div className={`story-art story-art-${product.id}`}>
                    <div className="story-glow" />
                    <ProductScene id={product.id} />
                    <div className="story-watermark"><Icon /></div>
                  </div>
                </article>
              )
            })}
          </div>
          <div className="story-footer"><span>ONE PARTNER FOR YOUR NEXT CHAPTER</span><Link to="/solutions">Discover all solutions <ArrowRight /></Link></div>
        </div>
      </section>

      <section className="section why-section">
        <div className="container why-grid">
          <div className="why-title reveal-on-scroll">
            <div className="section-label">WHY SAAN360</div>
            <h2>Built Around<br /><em>Your Business.</em></h2>
            <p>We bring strategy, technology and support together to create measurable business value.</p>
          </div>
          <div className="why-list reveal-on-scroll">
            {[
              ['Complete Business Solutions', 'Every essential capability under one roof.'],
              ['Integrated Technology', 'Systems designed to share data and work together.'],
              ['Business-Focused Approach', 'Solutions shaped around real operational needs.'],
              ['Scalable & Efficient', 'Technology that grows with your organization.'],
              ['Customer-Centric Support', 'Responsive guidance for better outcomes.'],
            ].map(([title, text]) => (
              <div className="why-item" key={title}><Check /><div><h3>{title}</h3><p>{text}</p></div></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section growth-section">
        <div className="container">
          <div className="section-heading centered">
            <div><div className="section-label">HOW WE HELP YOU GROW</div><h2>From Complexity to<br /><em>Continuous Growth.</em></h2></div>
          </div>
          <div className="growth-flow">
            {[
              ['01', 'Manage', 'Centralize operations'],
              ['02', 'Connect', 'Unify communication'],
              ['03', 'Engage', 'Strengthen relationships'],
              ['04', 'Grow', 'Make data-led decisions'],
            ].map(([number, title, text], index) => (
              <div className="flow-step" key={title}>
                <span>{number}</span><h3>{title}</h3><p>{text}</p>{index < 3 && <ArrowRight className="flow-arrow" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-banner">
          <div><div className="section-label">START THE CONVERSATION</div><h2>Let&apos;s Build a Smarter Business Together.</h2><p>Discover how Saan360 can simplify operations and accelerate your digital growth.</p></div>
          <Link className="button button-gold" to="/contact">Talk to Our Team <ArrowRight /></Link>
        </div>
      </section>
    </main>
  )
}

function About() {
  return (
    <main>
      <section className="page-hero">
        <div className="container"><div className="section-label">ABOUT SAAN360</div><h1>Technology That Connects<br /><em>Every Part of Your Business.</em></h1></div>
      </section>
      <section className="section about-intro">
        <div className="container about-grid">
          <div><div className="section-label">WHO WE ARE</div><h2>One ecosystem.<br /><em>Endless potential.</em></h2></div>
          <div><p>Saan360 is an integrated business solutions provider focused on helping businesses simplify operations, improve productivity, strengthen customer relationships and accelerate digital transformation.</p><p>We bring together business management systems, workforce solutions, digital marketing and intelligent communication platforms to provide businesses with a complete technology ecosystem.</p></div>
        </div>
      </section>
      <section className="section vision-section">
        <div className="container vision-grid">
          <article><span>VISION</span><h2>To become a trusted business technology partner, empowering organizations to grow smarter through innovation, integration and digital transformation.</h2></article>
          <article><span>MISSION</span><h2>To deliver reliable, scalable and integrated business solutions that simplify operations, enhance customer engagement and create measurable business value.</h2></article>
        </div>
      </section>
      <section className="section approach-section">
        <div className="container">
          <div className="section-heading"><div><div className="section-label">OUR APPROACH</div><h2>Four principles.<br /><em>One clear direction.</em></h2></div></div>
          <div className="approach-grid">
            {[
              ['01', 'Understand', 'Understand each business’s unique requirements.'],
              ['02', 'Simplify', 'Reduce complexity through intelligent solutions.'],
              ['03', 'Integrate', 'Connect different business functions.'],
              ['04', 'Grow', 'Enable continuous improvement and business growth.'],
            ].map(([number, title, text]) => <article key={title}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </div>
      </section>
      <section className="section commitment-section">
        <div className="container commitment-grid">
          <h2>Our commitment is to<br /><em>lasting business progress.</em></h2>
          <div>{['Business efficiency', 'Digital transformation', 'Customer engagement', 'Workforce management', 'Innovation and growth', 'Long-term customer relationships'].map((item) => <span key={item}><Check /> {item}</span>)}</div>
        </div>
      </section>
    </main>
  )
}

function Solutions() {
  const navigate = useNavigate()
  const enquire = (value: string) => navigate(`/contact?interest=${encodeURIComponent(value)}`)
  return (
    <main>
      <section className="page-hero solutions-hero">
        <div className="container"><div className="section-label">PRODUCTS &amp; SERVICES</div><h1>One Integrated Portfolio.<br /><em>Every Business Capability.</em></h1></div>
      </section>
      {solutionSections.map((solution, solutionIndex) => {
        const Icon = solution.icon
        return (
          <section className={`solution-detail ${solutionIndex % 2 ? 'solution-alt' : ''}`} key={solution.name}>
            <div className="container solution-layout reveal-on-scroll">
              <div className="solution-overview" style={{ '--accent': solution.accent } as React.CSSProperties}>
                <div className="solution-icon"><Icon /></div>
                <span>{solution.tag}</span>
                <h2>{solution.name}</h2>
                <p>{solution.description}</p>
                <button className="button button-primary" onClick={() => enquire(solutionIndex === 0 ? 'Saan Business System – ERP' : solutionIndex === 1 ? 'Saan Connect – WhatsApp' : solutionIndex === 2 ? 'Saan Digital – Social Media Management' : 'Saan People – HRIS')}>Enquire Now <ArrowRight /></button>
              </div>
              <div className="solution-groups">
                {solution.groups.map((group) => (
                  <article key={group.title}>
                    <h3>{group.title}</h3>
                    <ul>{group.items.map((item) => <li key={item}><Check /> {item}</li>)}</ul>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )
      })}
      <section className="analytics-section">
        <div className="container analytics-grid">
          <div className="analytics-icon"><BarChart3 /></div>
          <div><div className="section-label">PREMIUM SERVICE</div><h2>Business Intelligence<br /><em>&amp; Analytics</em></h2><p>Transform business data into meaningful insights and informed decisions through intelligent reporting and analytics.</p></div>
          <div className="analytics-list">{['Interactive dashboards', 'Business performance monitoring', 'Data visualization', 'Management reports', 'KPI tracking', 'Decision-support analytics'].map((item) => <span key={item}><Check /> {item}</span>)}</div>
          <button className="button button-gold" onClick={() => enquire('Business Intelligence & Analytics')}>Enquire Now <ArrowRight /></button>
        </div>
      </section>
    </main>
  )
}

function Contact() {
  const location = useLocation()
  const [status, setStatus] = useState('')
  const initialInterest = new URLSearchParams(location.search).get('interest') || 'General Enquiry'

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.checkValidity()) {
      form.reportValidity()
      setStatus('Please complete the required fields correctly.')
      return
    }
    setStatus('Your enquiry is ready, but no submission service is connected yet. Please configure the API or email endpoint in the centralized form handler before this site can send enquiries.')
  }

  return (
    <main>
      <section className="page-hero contact-hero">
        <div className="container"><div className="section-label">CONTACT US</div><h1>Let&apos;s Talk About<br /><em>Your Business.</em></h1></div>
      </section>
      <section className="section contact-section">
        <div className="container contact-grid">
          <aside className="contact-info">
            <div className="section-label">CONTACT INFORMATION</div>
            <h2>We&apos;re ready to find the right solution for you.</h2>
            <p>Have a business requirement or looking for the right solution? Our team is ready to help you find the right technology for your business.</p>
            <div className="contact-method"><Phone /><div><span>Phone</span><strong>{companyConfig.phone}</strong></div></div>
            <div className="contact-method"><Mail /><div><span>Email</span><strong>{companyConfig.email}</strong></div></div>
            <div className="contact-method"><MapPin /><div><span>Address</span><strong>{companyConfig.address}</strong></div></div>
            <div className="contact-method"><MessageCircle /><div><span>WhatsApp</span><strong>{companyConfig.whatsappNumber}</strong></div></div>
          </aside>
          <form className="contact-form" onSubmit={submit} noValidate={false}>
            <div className="form-heading"><span>ENQUIRY FORM</span><h2>Tell us what you need.</h2></div>
            <div className="form-grid">
              <label>Name*<input name="name" required placeholder="Your full name" /></label>
              <label>Company Name (Optional)<input name="company" placeholder="Your company" /></label>
              <label>Mobile Number*<input name="phone" required pattern="[0-9+ ()-]{7,20}" placeholder="+91 00000 00000" /></label>
              <label>Email Address*<input name="email" type="email" required placeholder="name@company.com" /></label>
              <label className="full">Interested Product / Service*
                <select name="interest" defaultValue={initialInterest} required>
                  {enquiryOptions.map((option) => <option key={option} value={option}>{option}</option>)}
                </select>
              </label>
              <label className="full">Message (Optional)<textarea name="message" minLength={10} rows={5} placeholder="Tell us about your requirement" /></label>
            </div>
            {status && <div className="form-status" role="status">{status}</div>}
            <button className="button button-primary submit-button" type="submit">Send Enquiry <ArrowRight /></button>
          </form>
        </div>
      </section>
    </main>
  )
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
