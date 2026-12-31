import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, MapPin, Phone, Clock3, Menu, X, Scissors, Sparkles, Navigation } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import FoldText from './components/FoldText.jsx';
import Silk from './components/Silk.jsx';

gsap.registerPlugin(ScrollTrigger);

const phone = '+919736333400';
const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=Deecent+Men%27s+Salon%2C+62+above+Satya+Jewellers%2C+Middle+Bazar%2C+Shimla';
const services = [
  { n: '01', title: 'Haircuts', copy: 'Classic cuts and modern styles shaped around your look.', tag: 'CUT & DETAIL' },
  { n: '02', title: 'Beard grooming', copy: 'Beard trimming and clean finishing for a sharper profile.', tag: 'SHAPE & DEFINE' },
  { n: '03', title: 'Hair styling', copy: 'Everyday styling and finishing for a put-together look.', tag: 'STYLE & FINISH' },
  { n: '04', title: 'Hair wash', copy: 'A simple refresh before or after your styling service.', tag: 'REFRESH' },
  { n: '05', title: 'Hair treatments', copy: 'Hair spa and rebonding services.', tag: 'CARE' },
  { n: '06', title: 'Hair highlights', copy: 'Colour accents to bring dimension to your style.', tag: 'COLOUR' },
];
const gallery = [
  { src: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1000&q=85', alt: 'Men’s haircut and fade styling reference', label: 'THE FADE' },
  { src: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1000&q=85', alt: 'Barber tools and grooming setup reference', label: 'THE CRAFT' },
  { src: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=1000&q=85', alt: 'Men’s hairstyle reference', label: 'THE FINISH' },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [loaded, setLoaded] = useState(false);
  const root = useRef(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(true), 900);
    const ctx = gsap.context(() => {
      gsap.from('.hero-kicker, .hero-title, .hero-copy, .hero-actions', {
        y: 28, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out', delay: 0.75
      });
      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.fromTo(el, { y: 34, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.8, ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true }
        });
      });
      gsap.to('.hero-image', {
        yPercent: 12, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
      });
      const ids = ['home', 'about', 'services', 'gallery', 'visit', 'contact'];
      ids.forEach((id) => ScrollTrigger.create({
        trigger: `#${id}`, start: 'top center', end: 'bottom center',
        onEnter: () => setActive(id), onEnterBack: () => setActive(id)
      }));
    }, root);
    return () => { window.clearTimeout(timer); ctx.revert(); };
  }, []);

  const goTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  const nav = [
    ['home', 'Home'], ['about', 'About'], ['services', 'Services'],
    ['gallery', 'Gallery'], ['visit', 'Find us'], ['contact', 'Contact']
  ];

  return <div ref={root} className={`site ${loaded ? 'is-loaded' : ''}`}>
    <div className="intro-cover" aria-hidden="true"><div className="intro-mark">D<span>.</span></div><div className="intro-line" /></div>
    <header className="site-header">
      <a className="brand" href="#home" onClick={(e) => {e.preventDefault(); goTo('home')}} aria-label="Deecent Men's Salon home">
        <span className="brand-mark">D<span>.</span></span>
        <span className="brand-name">DEECENT <small>MEN'S SALON</small></span>
      </a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {nav.map(([id, label]) => <button key={id} className={active === id ? 'active' : ''} onClick={() => goTo(id)}>{label}</button>)}
      </nav>
      <a className="header-call" href={`tel:${phone}`}><Phone size={14}/> <span>Call salon</span></a>
      <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>
    {menuOpen && <nav className="mobile-menu">{nav.map(([id, label]) => <button key={id} onClick={() => goTo(id)}>{label}<ArrowUpRight size={16}/></button>)}</nav>}

    <main>
      <section className="hero section" id="home">
        <div className="hero-image" role="img" aria-label="Barber working on a men's haircut" />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow hero-kicker"><span className="eyebrow-line"/> MEN'S GROOMING · SHIMLA</p>
          <h1 className="hero-title">Own your<br/><em>look.</em></h1>
          <p className="hero-copy">Good grooming starts with the details. Find your next cut at Deecent Men's Salon, in the heart of Shimla.</p>
          <div className="hero-actions">
            <a className="btn btn-primary magnetic" href={`tel:${phone}`}><Phone size={16}/> Call to enquire <ArrowUpRight size={16}/></a>
            <button className="text-link" onClick={() => goTo('services')}>Explore services <ArrowDown size={15}/></button>
          </div>
        </div>
        <div className="hero-bottom"><span>62 / MIDDLE BAZAR / SHIMLA</span><span>SCROLL TO EXPLORE <i/></span></div>
      </section>

      <div className="section-progress" aria-label="Page sections">
        {nav.map(([id, label], i) => <button key={id} onClick={() => goTo(id)} className={active === id ? 'current' : ''}><span>{String(i+1).padStart(2,'0')}</span>{label}</button>)}
      </div>

      <section className="about section section-pad" id="about">
        <div className="section-label reveal"><span>01 / THE SALON</span><span>LOCAL CRAFT. PERSONAL STYLE.</span></div>
        <div className="about-grid">
          <div className="about-heading reveal"><p className="eyebrow">A BETTER KIND OF ROUTINE</p><h2>Sharp details.<br/><em>Everyday confidence.</em></h2></div>
          <div className="about-copy reveal"><p>Deecent Men's Salon is a men's hair and grooming salon located in Middle Bazar, Shimla. Whether you're after a clean everyday cut or a more considered style, make time for the details that make it yours.</p><button className="under-link" onClick={() => goTo('visit')}>Find the salon <ArrowUpRight size={16}/></button></div>
        </div>
        <div className="about-strip reveal"><span><Scissors size={17}/> HAIR & GROOMING</span><span><MapPin size={17}/> MIDDLE BAZAR, SHIMLA</span><span><Sparkles size={17}/> YOUR STYLE, YOUR WAY</span></div>
      </section>

      <section className="services section section-pad" id="services">
        <div className="section-label reveal"><span>02 / WHAT WE DO</span><span>THE ESSENTIALS, DONE WITH CARE.</span></div>
        <div className="services-head reveal"><h2>Made for your<br/><em>kind of style.</em></h2><p>From the first cut to the final finish, explore the grooming services available at Deecent Men's Salon.</p></div>
        <div className="service-list">
          {services.map((s) => <div className="service-row reveal" key={s.n}><span className="service-number">{s.n}</span><div className="service-name"><h3>{s.title}</h3><p>{s.copy}</p></div><span className="service-tag">{s.tag}</span><span className="service-arrow"><ArrowUpRight size={19}/></span></div>)}
        </div>
        <div className="service-note reveal"><span>HAVE A SERVICE IN MIND?</span><a href={`tel:${phone}`}>Call to enquire <ArrowUpRight size={15}/></a></div>
      </section>

      <section className="gallery section section-pad" id="gallery">
        <div className="section-label reveal"><span>03 / STYLE NOTES</span><span>INSPIRED BY THE DETAILS.</span></div>
        <div className="gallery-head reveal"><h2>Find your<br/><em>next look.</em></h2><p>A selection of men's grooming and styling references to help you explore your next look.</p></div>
        <div className="gallery-grid">
          {gallery.map((item, i) => <figure className={`gallery-item gallery-item-${i+1} reveal`} key={item.label}><div className="gallery-img-wrap"><img src={item.src} alt={item.alt} loading="lazy"/><span className="gallery-number">0{i+1}</span></div><figcaption>{item.label}<span>STYLE REFERENCE</span></figcaption></figure>)}
        </div>
        <p className="gallery-disclaimer">Illustrative style imagery. Salon work photographs can be added when supplied.</p>
      </section>

      <section className="visit section section-pad" id="visit">
        <div className="section-label reveal"><span>04 / COME BY</span><span>FIND US IN SHIMLA.</span></div>
        <div className="visit-grid">
          <div className="visit-info reveal"><p className="eyebrow">YOUR LOCAL GROOMING STOP</p><h2>Just around<br/><em>the corner.</em></h2>
            <div className="detail-block"><MapPin size={18}/><div><small>ADDRESS</small><p>62, above Satya Jewellers,<br/>Middle Bazar, The Mall,<br/>Shimla, Himachal Pradesh 171001</p></div></div>
            <div className="detail-block"><Clock3 size={18}/><div><small>OPENING HOURS</small><p>Monday: 9:00 AM – 8:00 PM<br/>Tuesday: Closed<br/>Wednesday – Sunday: 9:00 AM – 8:00 PM</p></div></div>
            <div className="visit-actions"><a className="btn btn-primary" href={mapsUrl} target="_blank" rel="noreferrer"><Navigation size={16}/> Get directions <ArrowUpRight size={16}/></a><a className="under-link" href={`tel:${phone}`}>+91 97363 33400 <Phone size={14}/></a></div>
          </div>
          <div className="map-panel reveal"><iframe title="Map showing Deecent Men's Salon in Middle Bazar, Shimla" src="https://maps.google.com/maps?q=Deecent%20Men%27s%20Salon%2C%2062%20above%20Satya%20Jewellers%2C%20Middle%20Bazar%2C%20Shimla&t=&z=16&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/><a href={mapsUrl} target="_blank" rel="noreferrer" className="map-caption"><MapPin size={15}/> OPEN IN GOOGLE MAPS <ArrowUpRight size={14}/></a></div>
        </div>
      <div className="contact" id="contact">
        <div className="contact-silk"><Silk color="#093E78" sheenColor="#d5e6ff" speed={1.1} scale={1.1} rotation={0.35} sheen={0.35} depth={0.45} glow={0.12} noiseIntensity={0.35} mouseInteraction={false} clickRipple={false} intro={false} dpr={1}/></div>
        <div className="contact-content reveal"><p className="eyebrow">05 / MAKE THE FIRST MOVE</p><FoldText text="Ready for a fresh cut?" foldStyle="paper" splitBy="word" hinge="top" trigger="scroll" duration={0.6} stagger={0.07} fontSize="clamp(2.7rem, 7vw, 6.8rem)" fontWeight={700} color="#fff" className="contact-title"/>
          <p>Call Deecent Men's Salon to enquire about your next haircut or grooming service.</p>
          <a className="btn btn-light magnetic" href={`tel:${phone}`}><Phone size={16}/> +91 97363 33400 <ArrowUpRight size={16}/></a>
        </div>
        <div className="contact-side">DEECENT / SHIMLA / INDIA</div>
      </div>
      </section>

    </main>

    <footer className="footer section" id="footer">
      <div className="footer-main"><a className="brand brand-footer" href="#home" onClick={(e) => {e.preventDefault(); goTo('home')}}><span className="brand-mark">D<span>.</span></span><span className="brand-name">DEECENT <small>MEN'S SALON</small></span></a><p>Make room for a better routine.</p><a href={`tel:${phone}`} className="footer-phone">CALL THE SALON <ArrowUpRight size={15}/></a></div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} DEECENT MEN'S SALON</span><span>62, MIDDLE BAZAR, SHIMLA</span><button onClick={() => goTo('home')}>BACK TO TOP ↑</button></div>
    </footer>
  </div>;
}
export default App;
