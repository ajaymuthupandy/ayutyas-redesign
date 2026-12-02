"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const WHATSAPP = "https://wa.me/6282144002161";
const MAPS = "https://www.google.com/maps/place/?q=place_id:ChIJT8mJZWUV0i0RYD6F2_LX0Kc";

type NavItem = {
  label: string;
  id: string;
  service?: number;
  children: { label: string; id: string; service?: number }[];
};

const nav: NavItem[] = [
  { label: "Tyas", id: "about", children: [{ label: "Home", id: "home" }, { label: "About Tyas", id: "about" }, { label: "Holistic menu", id: "services" }] },
  { label: "Tarot", id: "tarot", service: 0, children: [{ label: "Private tarot reading", id: "tarot" }, { label: "Tarot workshop", id: "services", service: 0 }, { label: "Tarot Deck Indonesia", id: "tarot" }] },
  { label: "Yoga", id: "services", service: 1, children: [{ label: "Yoga practices", id: "services", service: 1 }, { label: "Private Yin & Sound", id: "services", service: 1 }] },
  { label: "Sound Healing", id: "services", service: 2, children: [{ label: "Sound healing services", id: "services", service: 2 }, { label: "Private sound therapy", id: "services", service: 2 }, { label: "Light & sound therapy", id: "services", service: 3 }] },
  { label: "Bali", id: "retreat", children: [{ label: "Nyepi retreat", id: "retreat" }, { label: "Our Sukawati home", id: "location" }] },
  { label: "Stories", id: "stories", children: [] },
  { label: "Connect", id: "contact", children: [] },
];

const services = [
  {
    name: "Tarot reading",
    title: "Clarity for your next chapter",
    description: "Intuitive readings create a sacred space for insight, self-discovery and life’s transitions.",
    image: "/images/tarot-bg.webp",
    offerings: ["Personal tarot reading", "Focused questions", "Tarot workshops"],
  },
  {
    name: "Hatha & Yin yoga",
    title: "Strength meets stillness",
    description: "Mindful movement, breathwork and deep release bring body and mind back into harmony.",
    image: "/images/yoga-bg.webp",
    offerings: ["Private Hatha yoga", "Yin yoga & sound", "Personal consultation"],
  },
  {
    name: "Sound healing",
    title: "Let vibration restore you",
    description: "Tibetan and crystal bowls, flutes and tuning forks guide you into profound relaxation.",
    image: "/images/sound-bg.webp",
    offerings: ["Private sound therapy", "Group sound baths", "Sound healing workshops"],
  },
  {
    name: "Light therapy",
    title: "A quieter state of mind",
    description: "Calibrated light frequencies support deep meditation, creativity, rest and focus.",
    image: "/images/light-bg.webp",
    offerings: ["Private light session", "Stress & anxiety relief", "Sleep and meditation support"],
  },
];

const tarotCards = [
  { name: "The Star", message: "Trust the quiet hope that is already leading you forward." },
  { name: "The High Priestess", message: "Your intuition knows. Make space to listen before you act." },
  { name: "Wheel of Fortune", message: "A new cycle is opening. Move with it, not against it." },
  { name: "Strength", message: "Gentleness is your power today. Meet yourself with patience." },
  { name: "The Sun", message: "Let yourself be seen. Joy grows when you stop hiding from it." },
];

const testimonials = [
  { quote: "Tyas made me feel at ease right away. An authentic, non-touristy experience surrounded by beautiful rice fields.", name: "Jenny K.", detail: "Tarot reading" },
  { quote: "The sounds brought on feelings that were profound, moving and spiritual. An absolute must-do experience in Bali.", name: "Poh W.", detail: "Sound healing" },
  { quote: "Tyas is incredibly knowledgeable and creates a safe, welcoming space. Every session feels personal and considered.", name: "Anneke K.", detail: "Tarot workshop & Yin sound healing" },
];

function Arrow({ direction = "right" }: { direction?: "left" | "right" }) {
  return (
    <svg className={direction === "left" ? "flip" : ""} width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14M14 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Mandala({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" aria-hidden="true">
      <circle cx="100" cy="100" r="54" stroke="currentColor" />
      <circle cx="100" cy="100" r="23" stroke="currentColor" />
      <path d="M100 15 126 74 185 100 126 126 100 185 74 126 15 100 74 74 100 15Z" stroke="currentColor" />
      <path d="m40 40 67 17 53 53-17-67-53-53-17 67-53 53 67 17 53-53" stroke="currentColor" />
      <path d="M46 100c27-32 81-32 108 0-27 32-81 32-108 0Z" stroke="currentColor" />
    </svg>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const heroTrigger = useRef<ScrollTrigger | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [heroSlide, setHeroSlide] = useState(0);
  const [activeService, setActiveService] = useState(0);
  const [selectedCard, setSelectedCard] = useState<number | null>(null);
  const [review, setReview] = useState(0);
  const [bookingService, setBookingService] = useState(0);
  const service = services[activeService];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const context = gsap.context(() => {
      let currentSlide = 0;
      const header = document.querySelector<HTMLElement>(".site-header");
      heroTrigger.current = ScrollTrigger.create({
        trigger: "#home",
        start: `top top+=${header?.offsetHeight ?? 110}`,
        end: () => `+=${window.innerHeight * (services.length - 1)}`,
        pin: true,
        pinSpacing: true,
        scrub: 0.5,
        onUpdate: (self) => {
          const nextSlide = Math.min(services.length - 1, Math.floor(self.progress * services.length));
          if (nextSlide !== currentSlide) {
            currentSlide = nextSlide;
            setHeroSlide(nextSlide);
          }
        },
      });

      gsap.from(".hero-animate", { y: 28, opacity: 0, duration: 0.8, stagger: 0.09, ease: "power3.out" });
      gsap.from(".hero-service-dock button", { y: 20, opacity: 0, duration: 0.55, stagger: 0.08, delay: 0.45, ease: "power3.out" });
      gsap.from(".hero-facts > span", { y: 14, opacity: 0, duration: 0.5, stagger: 0.1, delay: 0.55 });

      gsap.utils.toArray<HTMLElement>(".reveal").forEach((element, index) => {
        gsap.from(element, { x: index % 2 === 0 ? -12 : 12, y: 22, opacity: 0, duration: 0.65, ease: "power3.out", scrollTrigger: { trigger: element, start: "top 88%", once: true } });
      });

      const staggerIn = (selector: string, trigger: string, x = 0) => {
        gsap.from(selector, { x, y: x === 0 ? 18 : 0, opacity: 0, duration: 0.5, stagger: 0.08, ease: "power2.out", scrollTrigger: { trigger, start: "top 86%", once: true } });
      };
      staggerIn(".service-tab", ".service-tabs", -18);
      staggerIn(".retreat-details span", ".retreat-details");
      staggerIn(".about-values span", ".about-values");
      staggerIn(".location-card", ".location-gallery");
      staggerIn(".booking-options button", ".booking-options");
      staggerIn(".review-dots button", ".review-dots");

      gsap.from(".tarot-card-inner", { rotationY: -70, opacity: 0, duration: 0.65, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: ".tarot-deck", start: "top 86%", once: true } });
      gsap.to(".tarot-mandala", { rotation: 360, duration: 45, repeat: -1, ease: "none" });
      [".retreat-mandala", ".contact-mandala"].forEach((selector) => {
        const element = document.querySelector(selector);
        if (!element) return;
        gsap.to(element, { rotation: 35, ease: "none", scrollTrigger: { trigger: element.parentElement, start: "top bottom", end: "bottom top", scrub: 1 } });
      });
    }, root);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts.ready.then(refresh);
    return () => {
      window.removeEventListener("load", refresh);
      context.revert();
      heroTrigger.current = null;
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const navigateTo = (event: React.MouseEvent<HTMLAnchorElement>, id: string, serviceIndex?: number) => {
    event.preventDefault();
    setMenuOpen(false);
    if (serviceIndex !== undefined) setActiveService(serviceIndex);
    window.history.pushState(null, "", `#${id}`);
    requestAnimationFrame(() => {
      const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
      if (id === "home") window.scrollTo({ top: 0, behavior });
      else document.getElementById(id)?.scrollIntoView({ behavior, block: "start" });
    });
  };
  const goToHeroSlide = (index: number) => {
    setHeroSlide(index);
    const trigger = heroTrigger.current;
    if (!trigger) return;
    const progress = (index + 0.5) / services.length;
    window.scrollTo({
      top: trigger.start + (trigger.end - trigger.start) * progress,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };

  const tiltCard = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    event.currentTarget.style.transform = `translateY(-12px) rotateX(${-y * 10}deg) rotateY(${x * 12}deg)`;
  };
  const resetTilt = (event: React.PointerEvent<HTMLButtonElement>) => { event.currentTarget.style.transform = ""; };
  const bookingLink = `${WHATSAPP}?text=${encodeURIComponent(`Hello Tyas, I would like to ask about a ${services[bookingService].name.toLowerCase()} session.`)}`;

  return (
    <div ref={root} className="site-shell">
      <header className="site-header">
        <div className="top-bar">
          <div className="top-bar-inner">
            <div className="top-bar-left">
              <a href="tel:+6282144002161" className="top-bar-item"><span aria-hidden="true">✆</span>Contact +62 821 4400 2161</a>
              <a href="mailto:info@ayutyas.com" className="top-bar-item"><span aria-hidden="true">✉</span>Info@ayutyas.com</a>
              <a href={MAPS} target="_blank" rel="noreferrer" className="top-bar-item"><span aria-hidden="true">⌖</span>Jl. Pantai Purnama, Sukawati, Bali</a>
            </div>
            <div className="top-bar-right">
              <span className="top-bar-social-label">Follow us on social</span>
              <a href="https://www.instagram.com/ayutyas_holistic/" target="_blank" rel="noreferrer" aria-label="Instagram">Instagram</a>
              <span className="lang-flag" aria-label="Bahasa Indonesia">🇮🇩</span><span className="lang-flag lang-flag--active" aria-label="English">🇬🇧</span>
            </div>
          </div>
        </div>
        <div className="header-main">
          <a href="#home" className="brand" aria-label="Ayutyas home" onClick={(event) => navigateTo(event, "home")}>
            <Image src="/images/logo.webp" alt="Ayutyas" width={505} height={174} priority />
          </a>
          <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
            {nav.map((item) => (
              <div className="nav-dropdown" key={item.label}>
                <a className="nav-link" href={`#${item.id}`} onClick={(event) => navigateTo(event, item.id, item.service)}><span className="nav-star">✦</span>{item.label}</a>
                {item.children.length > 0 && <div className="nav-dropdown-menu">
                  {item.children.map((child) => <a key={child.label} href={`#${child.id}`} onClick={(event) => navigateTo(event, child.id, child.service)}>{child.label}</a>)}
                </div>}
              </div>
            ))}
            <a className="nav-book mobile-book" href={WHATSAPP} target="_blank" rel="noreferrer" onClick={closeMenu}>Book a session</a>
          </nav>
          <button className={menuOpen ? "menu-toggle is-open" : "menu-toggle"} type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span /><span />
          </button>
        </div>
      </header>

      <main>
        <section id="home" className="section-frame hero">
          <div className="hero-slides" aria-hidden="true">
            {services.map((item, index) => <div key={item.name} className={heroSlide === index ? "hero-slide active" : "hero-slide"}><Image src={item.image} alt="" fill priority={index === 0} sizes="100vw" /></div>)}
          </div>
          <div className="hero-shade" aria-hidden="true" />
          <div className="hero-copy">
            <h1 className="hero-animate">Awaken your<br /><em>authentic self.</em></h1>
            <p className="hero-animate">Tarot, yoga, sound and light therapy in an intimate healing home near Ubud, Bali.</p>
            <div className="hero-actions hero-animate">
              <a className="button button-gold" href={WHATSAPP} target="_blank" rel="noreferrer">Begin your journey <Arrow /></a>
              <a className="text-link" href="#services">Explore practices <Arrow /></a>
            </div>
            <div className="hero-facts hero-animate"><span>Private sessions</span><span>Small groups up to 3</span><span>Open daily, 09:00–18:00</span></div>
          </div>
          <div className="hero-feature hero-animate" key={services[heroSlide].name}>
            <Mandala />
            <h2>{services[heroSlide].name}</h2>
            <p>{services[heroSlide].description}</p>
            <a className="text-link" href="#services" onClick={(event) => navigateTo(event, "services", heroSlide)}>View this practice <Arrow /></a>
          </div>
          <div className="hero-service-dock hero-animate" aria-label="Preview our practices">
            {services.map((item, index) => <button key={item.name} type="button" className={heroSlide === index ? "active" : ""} aria-pressed={heroSlide === index} onClick={() => goToHeroSlide(index)}><span className="hero-dock-dot" aria-hidden="true" /><span>{item.name}</span></button>)}
          </div>
        </section>

        <section id="services" className="section-frame services-section">
          <div className="services-heading reveal">
            <h2>Find your way<br />back to <em>balance.</em></h2>
            <p>Personal sessions and workshops, shaped around what you need.</p>
            <div className="services-note"><span>Learn</span><span>Receive</span><span>Reconnect</span></div>
          </div>
          <div className="service-tabs reveal" role="tablist" aria-label="Healing services">
            {services.map((item, index) => (
              <button key={item.name} type="button" role="tab" aria-selected={activeService === index} className={activeService === index ? "service-tab active" : "service-tab"} onClick={() => setActiveService(index)}>
                <span>{item.name}</span><Arrow />
              </button>
            ))}
          </div>
          <div className="service-stage reveal" role="tabpanel" key={service.name}>
            <div className="service-image"><Image src={service.image} alt={service.name} fill sizes="(max-width: 800px) 90vw, 30vw" /></div>
            <div className="service-detail">
              <h3>{service.title}</h3><p>{service.description}</p>
              <ul>{service.offerings.map((item) => <li key={item}>{item}</li>)}</ul>
              <a className="text-link" href={WHATSAPP} target="_blank" rel="noreferrer">Ask about {service.name.toLowerCase()} <Arrow /></a>
            </div>
          </div>
        </section>

        <section id="retreat" className="section-frame retreat-section">
          <div className="retreat-image reveal"><Image src="/images/kembali.webp" alt="Kembali Nyepi retreat in Bali" fill sizes="(max-width: 800px) 100vw, 50vw" /></div>
          <div className="retreat-copy reveal">
            <h2>Kembali</h2><h3>A Nyepi retreat in Bali</h3>
            <p>Seven days in a Balinese village around the sacred day of silence, with Dea Putri and Tyas.</p>
            <div className="retreat-details"><span>4–10 March 2027</span><span>Blayu village, Bali</span><span>7 days, 6 nights</span></div>
            <details className="retreat-schedule" open><summary>Retreat highlights <Arrow /></summary><p>Daily yoga and meditation, sound bath, kirtan, melukat, ogoh-ogoh and a walk through Jatiluwih’s rice fields.</p></details>
            <a className="button button-light" href={WHATSAPP} target="_blank" rel="noreferrer">Discover the retreat <Arrow /></a>
          </div>
          <Mandala className="retreat-mandala" />
        </section>

        <section id="about" className="section-frame about-section">
          <div className="about-media reveal"><video autoPlay muted loop playsInline preload="metadata" poster="/images/tyas-portrait.webp" aria-label="Tyas at Ayutyas"><source src="/images/tyas-video.mp4" type="video/mp4" /></video></div>
          <div className="about-copy reveal">
            <h2>Meet <em>Tyas.</em></h2>
            <p>Rooted in Javanese traditions, Tyas offers intuitive guidance through ancient wisdom practices and genuine personal attention.</p>
            <blockquote>“Awareness is not about perfection. It is about living in accordance with your soul’s calling.”</blockquote>
            <div className="about-values"><span>Javanese traditions</span><span>Ancient wisdom</span><span>Personal guidance</span></div>
            <a className="text-link" href={WHATSAPP} target="_blank" rel="noreferrer">Connect with Tyas <Arrow /></a>
          </div>
        </section>

        <section id="tarot" className="section-frame tarot-section">
          <Mandala className="tarot-mandala" />
          <div className="tarot-intro reveal"><h2>A message for <em>you.</em></h2><p>Take a breath. Trust your inner knowing. Choose the card that feels right.</p></div>
          <div className="tarot-deck reveal" aria-label="Choose a tarot card">
            {tarotCards.map((card, index) => (
              <button key={card.name} className={selectedCard === index ? "tarot-card is-selected" : "tarot-card"} type="button" aria-label={`Choose card ${index + 1}`} aria-pressed={selectedCard === index} onClick={() => setSelectedCard(selectedCard === index ? null : index)} onPointerMove={tiltCard} onPointerLeave={resetTilt}>
                <span className="tarot-card-inner">
                  <span className="tarot-face tarot-back"><Image src="/images/card-back.webp" alt="Tarot Deck Indonesia card back" fill sizes="150px" /></span>
                  <span className="tarot-face tarot-front"><Mandala /><strong>{card.name}</strong><span>Tarot Deck Indonesia</span></span>
                </span>
              </button>
            ))}
          </div>
          <div className={selectedCard === null ? "tarot-message reveal" : "tarot-message reveal has-message"} aria-live="polite">
            {selectedCard === null ? <><h3>Tarot Deck Indonesia</h3><p>An upcoming 78-card deck rooted in Indonesian mythology and universal archetypal truths.</p></> : <><h3>{tarotCards[selectedCard].name}</h3><p>{tarotCards[selectedCard].message}</p><button className="draw-again" type="button" onClick={() => setSelectedCard(null)}>Choose another card <Arrow /></button></>}
          </div>
          <div className="tarot-steps reveal"><span>Breathe deeply</span><span>Choose intuitively</span><span>Reflect on your message</span></div>
        </section>

        <section id="location" className="section-frame location-section">
          <div className="location-heading reveal"><h2>A healing home,<br /><em>close to nature.</em></h2><div><p>Private sessions and small groups of up to three in Sukawati, near Ubud.</p><a className="text-link" href={MAPS} target="_blank" rel="noreferrer">Get directions <Arrow /></a></div></div>
          <div className="location-gallery reveal">
            <figure className="location-card location-mountain"><Image src="/images/mountain.webp" alt="Mount Agung view from Ayutyas" width={280} height={280} sizes="280px" /><figcaption><strong>Mount Agung</strong><span>A view that invites stillness</span></figcaption></figure>
            <figure className="location-card location-rice"><Image src="/images/ricefields.webp" alt="Rice fields around Ayutyas" width={280} height={280} sizes="280px" /><figcaption><strong>Emerald rice fields</strong><span>Nature at your doorstep</span></figcaption></figure>
            <figure className="location-card location-track"><Image src="/images/jogging.webp" alt="Sukawati jogging track" width={280} height={280} sizes="280px" /><figcaption><strong>Sukawati track</strong><span>Space to walk and reconnect</span></figcaption></figure>
            <div className="location-note"><Mandala /><h3>Small groups.<br />Personal attention.</h3><p>Jl. Pantai Purnama, Banjar Gelumpang, Sukawati</p><a className="text-link" href={MAPS} target="_blank" rel="noreferrer">Plan your visit <Arrow /></a></div>
          </div>
        </section>

        <section id="stories" className="section-frame stories-section">
          <div className="stories-image reveal"><Image src="/images/sound-bg.webp" alt="Ayutyas sound healing instruments" fill sizes="(max-width: 800px) 100vw, 35vw" /><Mandala /></div>
          <div className="stories-content reveal">
            <h2>Words from<br /><em>our guests.</em></h2><div className="stars" aria-label="Five star review">★★★★★</div>
            <blockquote key={review}>“{testimonials[review].quote}”</blockquote>
            <div className="review-meta"><div><strong>{testimonials[review].name}</strong><span>{testimonials[review].detail}</span></div><div className="review-controls"><button type="button" aria-label="Previous testimonial" onClick={() => setReview((review + testimonials.length - 1) % testimonials.length)}><Arrow direction="left" /></button><button type="button" aria-label="Next testimonial" onClick={() => setReview((review + 1) % testimonials.length)}><Arrow /></button></div></div>
            <div className="review-dots" aria-label="Choose a testimonial">{testimonials.map((item, index) => <button key={item.name} type="button" className={review === index ? "active" : ""} aria-label={`Show testimonial ${index + 1}`} aria-pressed={review === index} onClick={() => setReview(index)} />)}</div>
          </div>
        </section>

        <section id="contact" className="section-frame contact-section">
          <Mandala className="contact-mandala" />
          <div className="contact-copy reveal"><h2>Begin where <em>you are.</em></h2><p>Your session starts with a conversation.</p><span className="contact-note">Private sessions and small groups in our Sukawati healing home.</span></div>
          <div className="booking-panel reveal">
            <p>Choose a practice</p>
            <div className="booking-options">{services.map((item, index) => <button key={item.name} type="button" className={bookingService === index ? "active" : ""} aria-pressed={bookingService === index} onClick={() => setBookingService(index)}>{item.name}</button>)}</div>
            <div className="booking-meta"><span>Private or small group</span><span>Daily, 09:00–18:00</span></div>
            <a className="button button-gold" href={bookingLink} target="_blank" rel="noreferrer">Book {services[bookingService].name.toLowerCase()} <Arrow /></a>
          </div>
          <div className="contact-details reveal"><a href="mailto:info@ayutyas.com">info@ayutyas.com</a><a href="tel:+6282144002161">+62 821 4400 2161</a><span>Jl. Pantai Purnama, Sukawati, Bali</span></div>
        </section>
      </main>

      <footer className="site-footer">
        <a href="#home" className="footer-brand" aria-label="Back to top" onClick={(event) => navigateTo(event, "home")}><Image src="/images/tyas-portrait.webp" alt="Ayutyas" width={505} height={212} /></a>
        <nav aria-label="Footer navigation"><a href="#services">Services</a><a href="#retreat">Retreat</a><a href="#about">Meet Tyas</a><a href="#location">Visit</a></nav>
        <div className="footer-social"><a href="https://www.instagram.com/ayutyas_holistic/" target="_blank" rel="noreferrer">Instagram</a><a href="https://www.youtube.com/@ayutyasofficial" target="_blank" rel="noreferrer">YouTube</a></div>
        <p>© 2026 Ayutyas Holistic Healing Home</p>
      </footer>
    </div>
  );
}
