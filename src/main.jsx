import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const A = '/assets/';

const nav = [
  ['Home', 'home'],
  ['Menu', 'menu'],
  ['Our Story', 'story'],
  ['Locations', 'locations'],
  ['Catering', 'catering'],
  ['Journal', 'journal'],
];

const categories = [
  { slug: 'celebration-cakes', name: 'Celebration Cakes', note: 'Made for the table, and the photos after.', image: 'petit-paris-celebration-table.jpg', position: '52% 42%' },
  { slug: 'cheesecakes', name: 'Cheesecakes', note: 'Slow, creamy and worth sharing.', image: 'petit-paris-cheesecake-tres-leches.jpg', position: '45% 68%' },
  { slug: 'tres-leches', name: 'Tres Leches', note: 'Soft, chilled and quietly irresistible.', image: 'petit-paris-cheesecake-tres-leches.jpg', position: '76% 22%' },
  { slug: 'cookie-tins', name: 'Cookie Tins', note: 'A little something for later.', image: 'petit-paris-gifting.jpg', position: '58% 56%' },
  { slug: 'macarons', name: 'Macarons', note: 'Parisian colour in one delicate bite.', image: 'petit-paris-gifting.jpg', position: '15% 15%' },
  { slug: 'gifting', name: 'Gifting', note: 'Wrapped beautifully. Remembered easily.', image: 'petit-paris-gifting.jpg', position: '55% 52%' },
];

function useFocusTrap(active, onClose) {
  const panelRef = useRef(null);
  useEffect(() => {
    if (!active || !panelRef.current) return;
    const previous = document.activeElement;
    const panel = panelRef.current;
    const getFocusable = () => [...panel.querySelectorAll('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])')];
    getFocusable()[0]?.focus();
    const priorOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = event => {
      if (event.key === 'Escape') onClose();
      if (event.key !== 'Tab') return;
      const items = getFocusable();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = priorOverflow;
      previous?.focus?.();
    };
  }, [active]);
  return panelRef;
}

function Icon({ name, size = 20 }) {
  const paths = {
    search: <><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    bag: <><path d="M5 8h14l-1 13H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    close: <><path d="m5 5 14 14M19 5 5 19"/></>,
    arrow: <><path d="M4 12h15M14 7l5 5-5 5"/></>,
    heart: <path d="M20.8 5.7a5.5 5.5 0 0 0-7.8 0L12 6.8l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 22l7.8-7.4 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></>,
    chevron: <path d="m9 18 6-6-6-6"/>,
    check: <path d="m5 12 4 4L19 6"/>,
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

function BrandMark({ light = false }) {
  return <img className={`brand-mark ${light ? 'brand-mark--light' : ''}`} src={`${A}petit-paris-logo.png`} alt="Petit Paris" />;
}

function LinkButton({ href, children, variant = 'primary', onClick, type }) {
  return <a href={href} onClick={onClick} className={`button button--${variant}`} role={type === 'button' ? 'button' : undefined}>{children}<Icon name="arrow" size={18}/></a>;
}

function Header({ route, onSearch, onBag }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeMenu = () => setOpen(false);
  const menuRef = useFocusTrap(open, closeMenu);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    handler();
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);
  useEffect(() => setOpen(false), [route]);
  return <>
    <div className="offer-bar"><span>100% eggless patisserie</span><span className="offer-heart">♡</span><span>Jodhpur · Jaipur</span></div>
    <header className={`site-header ${scrolled || route !== 'home' ? 'site-header--solid' : ''}`}>
      <nav className="nav-shell" aria-label="Main navigation">
        <div className="nav-links nav-links--left">
          {nav.slice(0, 3).map(([label, slug]) => <a className={route === slug ? 'active' : ''} href={`#${slug}`} key={slug}>{label}</a>)}
        </div>
        <a className="nav-logo" href="#home" aria-label="Petit Paris home"><BrandMark /></a>
        <div className="nav-actions">
          <div className="nav-links nav-links--right">
            {nav.slice(3).map(([label, slug]) => <a className={route === slug ? 'active' : ''} href={`#${slug}`} key={slug}>{label}</a>)}
          </div>
          <button className="icon-button" onClick={onSearch} aria-label="Search"><Icon name="search" /></button>
          <button className="icon-button" onClick={onBag} aria-label="Open order bag"><Icon name="bag" /></button>
          <a href="#order" className="nav-order">Order online</a>
          <button className="mobile-menu-button" onClick={() => setOpen(true)} aria-label="Open menu"><Icon name="menu" size={24}/></button>
        </div>
      </nav>
    </header>
    <div ref={menuRef} className={`mobile-panel ${open ? 'mobile-panel--open' : ''}`} aria-hidden={!open} role="dialog" aria-modal="true" aria-label="Navigation menu">
      <div className="mobile-panel__head"><BrandMark/><button className="icon-button" onClick={closeMenu} aria-label="Close menu"><Icon name="close" size={24}/></button></div>
      <div className="mobile-panel__links">{nav.map(([label, slug]) => <a href={`#${slug}`} key={slug}>{label}<Icon name="arrow"/></a>)}</div>
      <a className="button button--primary" href="#order">Order online <Icon name="arrow"/></a>
      <p>Everyday deserves dessert.</p>
    </div>
  </>;
}

function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <picture className="hero__picture">
      <source media="(max-width: 700px)" srcSet={`${A}petit-paris-hero-mobile.jpg`}/>
      <img className="hero__photo" src={`${A}petit-paris-hero-desktop.jpg`} alt="Petit Paris illustrated stationery with framed patisserie portraits, striped borders and lace details" fetchPriority="high" />
    </picture>
    <div className="hero__wash" />
    <div className="hero__content">
      <span className="hero__edition">Postcard no. 01 · A note from Petit Paris</span>
      <span className="hand-note hero__bonjour">Bonjour, dessert lovers</span>
      <h1 id="hero-title">A little Paris.<br/><em>A lot of dessert.</em></h1>
      <p>Modern French-inspired, 100% eggless desserts made by Pastry Chef Sahil.</p>
      <div className="hero__actions"><LinkButton href="#menu">Explore the menu</LinkButton><LinkButton href="#order" variant="quiet">Order online</LinkButton></div>
    </div>
    <a className="hero__location" href="#locations"><Icon name="pin"/><span><small>Find us in</small>Jodhpur & Jaipur</span><Icon name="arrow"/></a>
  </section>;
}

function Statement() {
  return <section className="statement reveal">
    <div className="statement__mark" aria-hidden="true">PP</div>
    <p className="section-kicker">The Petit Paris way</p>
    <h2>Everyday deserves <em>dessert.</em></h2>
    <p className="statement__copy">A modern French-inspired patisserie, created by Pastry Chef Sahil and made entirely eggless. For birthdays, breakups and beautifully ordinary Tuesdays.</p>
    <div className="ink-rule"><span>made with care</span></div>
  </section>;
}

function FavouriteCard({ item, index, headingLevel = 'h3' }) {
  const Heading = headingLevel;
  return <article className="favourite-card reveal" style={{ '--delay': `${index * 60}ms` }}>
    <a href={`#product/${item.slug}`} className="favourite-card__visual" aria-label={`View ${item.name}`}>
      <img src={`${A}${item.image}`} alt={`${item.name} from the Petit Paris pastry counter`} loading="lazy" style={{ objectPosition: item.position }}/>
      {index === 0 && <span className="badge">Petit favourite</span>}
      <span className="round-arrow"><Icon name="arrow"/></span>
    </a>
    <div className="favourite-card__copy"><div><Heading>{item.name}</Heading><p>{item.note}</p></div><a href={`#product/${item.slug}`}>View selection</a></div>
  </article>;
}

function Favourites() {
  return <section className="favourites section-shell" aria-labelledby="favourites-title">
    <div className="section-heading reveal"><div><p className="section-kicker">From the pastry counter</p><h2 id="favourites-title">The Petit <em>favourites</em></h2></div><p>Meet the families everyone comes back for. Live items and prices will appear when the store catalogue is connected.</p></div>
    <div className="favourites-grid">{categories.slice(0, 4).map((item, i) => <FavouriteCard item={item} index={i} key={item.slug}/>)}</div>
    <div className="center-action"><LinkButton href="#menu" variant="outline">See the full menu</LinkButton></div>
  </section>;
}

function CategoryRail() {
  const ticker = 'Croissant concierge · Macaron muse · Cake courier · Dessert district · ';
  return <section className="dessert-city" aria-labelledby="dessert-city-title">
    <div className="character-ticker" aria-hidden="true"><div><span>{ticker}</span><span>{ticker}</span></div></div>
    <div className="category-rail">
      <div className="category-rail__art">
        <img src={`${A}petit-paris-character-parade.jpg`} alt="Petit Paris croissant, macaron and cake characters walking through an illustrated Paris" loading="lazy" />
        <div className="cast-caption"><span>Postcard no. 07</span><h2 id="dessert-city-title">Meet the<br/><em>Petit cast.</em></h2><p>In this city, every dessert has somewhere fabulous to be.</p></div>
        <span className="cast-stamp" aria-hidden="true"><img src={`${A}petit-paris-symbol.png`} alt=""/><small>Petit Paris</small></span>
      </div>
      <div className="category-rail__list">
        <p className="section-kicker">Choose your arrondissement</p>
        {categories.map((item, i) => <a href={`#product/${item.slug}`} key={item.slug}><span>{String(i + 1).padStart(2, '0')}</span>{item.name}<Icon name="arrow"/></a>)}
      </div>
    </div>
  </section>;
}

function Story() {
  return <section className="story section-shell" aria-labelledby="story-title">
    <div className="story__art reveal"><div className="story__frame"><img src={`${A}petit-paris-skyline.png`} alt="Petit Paris illustrated Paris skyline" loading="lazy" /></div><span className="story__stamp">100%<br/>eggless</span></div>
    <div className="story__copy reveal">
      <p className="section-kicker">By Pastry Chef Sahil</p>
      <h2 id="story-title">French spirit.<br/><em>Made here.</em></h2>
      <p>Petit Paris began with a simple belief: beautiful patisserie should feel special, never distant. The craft is French-inspired; the welcome is warm; every dessert is 100% eggless.</p>
      <blockquote>“Good days deserve cake. Bad days probably need it more.”</blockquote>
      <LinkButton href="#story" variant="text">Our story</LinkButton>
    </div>
  </section>;
}

function PatternBreak() {
  return <section className="pattern-break">
    <div className="pattern-break__paper"><span className="hand-note">a note from Paris</span><h2>Made for moments<br/><em>worth remembering.</em></h2><Icon name="heart" size={28}/></div>
  </section>;
}

function Community() {
  return <section className="community section-shell" aria-labelledby="community-title">
    <div className="community__copy reveal"><p className="section-kicker">The sweetest corner of the internet</p><h2 id="community-title">Loved by a very<br/><em>sweet community.</em></h2><p><strong>100K+</strong> people follow along for new bakes, big celebrations and small reasons to have dessert.</p><a className="social-link" href="https://instagram.com/petitparisofficial" target="_blank" rel="noreferrer"><Icon name="instagram"/> Follow @petitparisofficial <Icon name="arrow"/></a></div>
    <div className="community__mosaic reveal">
      <figure className="community-shot community-shot--large"><img src={`${A}petit-paris-celebration-table.jpg`} alt="A joyful Petit Paris celebration table" loading="lazy"/></figure>
      <figure className="community-shot community-shot--pattern"><img src={`${A}pattern-desserts.png`} alt="Petit Paris dessert illustration pattern" loading="lazy"/></figure>
      <figure className="community-shot community-shot--skyline"><img src={`${A}petit-paris-skyline.png`} alt="Petit Paris skyline illustration" loading="lazy"/></figure>
      <span className="community__sticker">made<br/>for sharing ♡</span>
    </div>
  </section>;
}

const locations = [
  { city: 'Jodhpur', address: '5, Gole Building, Nai Sarak, Jodhpur, Rajasthan 342001' },
  { city: 'Jaipur', address: 'C-59, Patrika Gate, Jawahar Circle, Jaipur, Rajasthan 302017' },
];

function Locations({ full = false }) {
  return <section className={`locations ${full ? 'locations--full' : ''}`} aria-labelledby="locations-title">
    <div className="locations__top section-shell reveal"><div><p className="section-kicker">Come say bonjour</p><h2 id="locations-title">Your little Paris,<br/><em>closer than you think.</em></h2></div><p>Drop in for a celebration cake, a quiet treat, or simply because you were nearby.</p></div>
    <div className="locations__cards section-shell">{locations.map((loc, i) => <article className="location-card reveal" key={loc.city}><div className="location-card__index">{String(i + 1).padStart(2, '0')}</div><div><h3>{loc.city}</h3><p>{loc.address}</p></div><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(loc.address)}`} target="_blank" rel="noreferrer">Get directions <Icon name="arrow"/></a></article>)}</div>
  </section>;
}

function OrderBlock({ selectedCity, setSelectedCity, notify }) {
  return <section className="order-block section-shell" aria-labelledby="order-title">
    <div className="order-block__inner reveal">
      <div><span className="hand-note">good idea</span><h2 id="order-title">Dessert is closer<br/><em>than you think.</em></h2><p>Choose your city to continue. Delivery-platform links can be connected when available.</p></div>
      <div className="order-block__form">
        <label htmlFor="city">Where are you ordering?</label>
        <div className="select-wrap"><Icon name="pin"/><select id="city" value={selectedCity} onChange={e => setSelectedCity(e.target.value)}><option>Jodhpur</option><option>Jaipur</option></select><Icon name="chevron"/></div>
        <button className="button button--primary" onClick={() => notify(`Ordering for ${selectedCity} is ready for its delivery link.`)}>Continue to order <Icon name="arrow"/></button>
        <small>No payment or order is placed on this preview site.</small>
      </div>
    </div>
  </section>;
}

function Gifting() {
  return <section className="gifting section-shell" aria-labelledby="gifting-title">
    <div className="gifting__visual reveal"><img src={`${A}petit-paris-gifting.jpg`} alt="A ribbon-tied Petit Paris dessert tin and gift packaging" loading="lazy"/><span className="ribbon-label">For birthdays,<br/>big news &<br/>just because.</span></div>
    <div className="gifting__copy reveal"><p className="section-kicker">Petit presents</p><h2 id="gifting-title">Gifts with very<br/><em>good taste.</em></h2><p>Thoughtful dessert boxes for celebrations, festivals, teams and people who deserve something sweet.</p><ul><li><Icon name="check"/> Celebration boxes</li><li><Icon name="check"/> Corporate & festive gifting</li><li><Icon name="check"/> Custom enquiries</li></ul><LinkButton href="#gifting">Explore gifting</LinkButton></div>
  </section>;
}

function Newsletter({ notify }) {
  const [email, setEmail] = useState('');
  const submit = e => { e.preventDefault(); if (!email.includes('@')) return notify('Please enter a valid email address.'); notify('You’re on the sweet list. Merci!'); setEmail(''); };
  return <section className="newsletter"><div className="newsletter__inner"><div><span className="hand-note">Stay in touch</span><h2>Sweet things,<br/>straight to your inbox.</h2><p>New bakes, seasonal drops and little surprises.</p></div><form onSubmit={submit} noValidate><label htmlFor="email">Email address</label><div><input id="email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)}/><button aria-label="Join the newsletter"><Icon name="arrow"/></button></div></form></div></section>;
}

function Home({ selectedCity, setSelectedCity, notify }) {
  return <><Hero/><Statement/><Favourites/><CategoryRail/><Story/><PatternBreak/><Community/><Locations/><OrderBlock selectedCity={selectedCity} setSelectedCity={setSelectedCity} notify={notify}/><Gifting/><Newsletter notify={notify}/></>;
}

function PageHero({ title, italic, eyebrow, children }) {
  return <section className="page-hero"><p className="section-kicker">{eyebrow}</p><h1>{title}<br/><em>{italic}</em></h1>{children && <p>{children}</p>}<span aria-hidden="true">♡</span></section>;
}

function MenuPage() {
  const [filter, setFilter] = useState('All');
  const shown = filter === 'All' ? categories : categories.filter(c => c.name.includes(filter));
  return <><PageHero title="The pastry" italic="counter." eyebrow="100% eggless menu">Browse the families below. Live items, prices and availability will appear when the store catalogue is connected.</PageHero><section className="menu-page section-shell"><div className="filter-row" aria-label="Filter menu">{['All','Cakes','Cheesecakes','Tres Leches','Cookie Tins'].map(f => <button className={filter === f ? 'active' : ''} onClick={() => setFilter(f)} key={f}>{f}</button>)}</div><div className="menu-grid">{shown.map((item, i) => <FavouriteCard item={item} index={i} headingLevel="h2" key={item.slug}/>)}</div><div className="catalogue-note"><Icon name="heart"/><p><strong>Catalogue preview</strong> — no prices or availability have been invented. Connect real store data here before launch.</p></div></section></>;
}

function ProductPage({ slug }) {
  const item = categories.find(c => c.slug === slug) || categories[0];
  return <section className="product-page section-shell"><a className="back-link" href="#menu">← Back to menu</a><div className="product-layout"><div className="product-image"><img src={`${A}${item.image}`} alt={`${item.name} editorial preview`} style={{ objectPosition: item.position }}/><span>Catalogue preview</span></div><div className="product-copy"><p className="section-kicker">Petit Paris selection</p><h1>{item.name}</h1><p className="product-lead">{item.note}</p><div className="data-placeholder"><span>Live menu data pending</span><p>Price, sizes, ingredients, allergens and availability will be shown here after verified catalogue data is connected.</p></div><a className="button button--primary" href="#order">Check availability <Icon name="arrow"/></a><div className="product-notes"><div><strong>100% eggless</strong><span>Made in the Petit Paris kitchen</span></div><div><strong>Need help?</strong><span>Ask the store about servings or customisation.</span></div></div></div></div></section>;
}

function StoryPage() { return <><PageHero title="A pastry chef’s" italic="little Paris." eyebrow="Our story">French-inspired craft, made warm, modern and entirely eggless.</PageHero><Story/><section className="editorial-copy section-shell"><p className="dropcap">Petit Paris is built around everyday celebration: the belief that the beautiful cake, the careful box and the last macaron should not be saved only for grand occasions.</p><div><h2>Care in every detail.</h2><p>From the illustrated packaging to the finish on each dessert, the brand brings one point of view to everything it makes: thoughtful, joyful and never too serious to share.</p></div></section><PatternBreak/></>; }

function CateringPage() { return <><PageHero title="Dessert for" italic="the whole table." eyebrow="Catering & events">Celebrations, intimate gatherings and office tables—made a little more Parisian.</PageHero><section className="service-page section-shell"><div className="service-page__photo"><img src={`${A}petit-paris-celebration-table.jpg`} alt="Petit Paris dessert table for an event"/></div><div className="service-page__content"><p className="section-kicker">Plan something sweet</p><h2>Tell us about the occasion.</h2><p>Event menus, quantities, lead times and customisation depend on the date and location. Send an enquiry and the team can confirm what is possible.</p><div className="service-list"><span>Celebrations</span><span>Office gatherings</span><span>Brand events</span><span>Dessert tables</span></div><a className="button button--primary" href="#contact">Start an enquiry <Icon name="arrow"/></a></div></section></>; }

function GiftingPage() { return <><PageHero title="Wrapped to make" italic="someone smile." eyebrow="Gifting">For birthdays, festivals, teams and very good reasons that need no name.</PageHero><Gifting/><section className="pattern-callout"><h2>A little Paris,<br/><em>beautifully boxed.</em></h2><a className="button button--primary" href="#contact">Ask about gifting <Icon name="arrow"/></a></section></>; }

function JournalPage() { const posts = [['The everyday cake','Why the best occasions are sometimes ordinary.'],['A note on eggless craft','The care behind structure, texture and finish.'],['Postcard from Jaipur','A small guide to stopping by for something sweet.']]; return <><PageHero title="Notes from" italic="the patisserie." eyebrow="Journal">Stories about craft, celebration and the many ways dessert finds us.</PageHero><section className="journal-grid section-shell">{posts.map((p,i)=><article key={p[0]}><div className={`journal-art journal-art--${i+1}`}>{i===0?<img src={`${A}petit-paris-celebration-table.jpg`} alt="A celebratory Petit Paris berry cake"/>:<img src={i===1?`${A}pattern-monogram.png`:`${A}petit-paris-skyline.png`} alt=""/>}</div><span>Petit Journal · Preview</span><h2>{p[0]}</h2><p>{p[1]}</p><button disabled>Story coming soon</button></article>)}</section></>; }

function OrderPage({ selectedCity, setSelectedCity, notify }) { return <><PageHero title="What sounds" italic="good today?" eyebrow="Order online">Choose your city. The live delivery destination can be connected before launch.</PageHero><OrderBlock selectedCity={selectedCity} setSelectedCity={setSelectedCity} notify={notify}/><Favourites/></>; }

function FAQPage() { const qs=[['Are all Petit Paris desserts eggless?','The supplied brand brief confirms Petit Paris is a 100% eggless patisserie.'],['Where can I find Petit Paris?','Current locations listed in the supplied brand assets are Jodhpur and Jaipur.'],['Can I order online?','This preview includes the city-selection flow. Verified delivery links still need to be connected.'],['Do you offer gifting or catering?','Yes. Availability, quantities and customisation should be confirmed directly with the team.']]; return <><PageHero title="A few helpful" italic="answers." eyebrow="Frequently asked questions"/><section className="faq section-shell">{qs.map(([q,a])=><details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</section></>; }

function ContactPage() { return <><PageHero title="Come say" italic="bonjour." eyebrow="Contact">For custom orders, events, gifting and everything in between.</PageHero><section className="contact-grid section-shell"><div><h2>Visit a patisserie</h2>{locations.map(x=><p key={x.city}><strong>{x.city}</strong>{x.address}</p>)}</div><div><h2>Write to the team</h2><p>Contact details were not included in the supplied assets. Add the verified phone and email here before launch.</p><a className="button button--outline" href="https://instagram.com/petitparisofficial" target="_blank" rel="noreferrer">Instagram <Icon name="arrow"/></a></div></section></>; }

function NotFound() { return <section className="not-found"><div className="empty-plate" aria-hidden="true"><span>♡</span></div><p className="section-kicker">404</p><h1>Oops, someone<br/><em>ate this page.</em></h1><a className="button button--primary" href="#home">Back to the patisserie <Icon name="arrow"/></a></section>; }

function Footer() {
  return <footer className="footer">
    <div className="footer__night">
      <picture className="footer__scene">
        <source media="(max-width: 700px)" srcSet={`${A}petit-paris-footer-mobile.jpg`}/>
        <img src={`${A}petit-paris-footer-desktop.jpg`} alt="Petit Paris pastry characters arriving at a glowing Paris patisserie after dark" loading="lazy"/>
      </picture>
      <div className="footer__stars" aria-hidden="true"><span>✦</span><span>♡</span><span>✧</span></div>
      <div className="footer__top section-shell">
        <div className="footer__brand"><div className="footer__ticket"><BrandMark/><p>100% eggless patisserie</p></div><span className="hand-note">Everyday deserves dessert.</span></div>
        <nav className="footer__links" aria-label="Footer navigation">
          <div><h2>Discover</h2><a href="#menu">Menu</a><a href="#story">Our Story</a><a href="#locations">Locations</a><a href="#journal">Journal</a></div>
          <div><h2>Celebrate</h2><a href="#gifting">Gifting</a><a href="#catering">Catering</a><a href="#order">Order Online</a><a href="#faq">FAQ</a></div>
          <div><h2>Find us</h2><a href="#locations">Jodhpur</a><a href="#locations">Jaipur</a><a href="https://instagram.com/petitparisofficial" target="_blank" rel="noreferrer">Instagram ↗</a></div>
        </nav>
      </div>
      <div className="footer__postcard"><span>One last sweet thing</span><strong>See you tomorrow,<br/><em>Paris.</em></strong><a href="#order">Save me a dessert <Icon name="arrow"/></a></div>
    </div>
    <div className="footer__bottom"><span>© {new Date().getFullYear()} Petit Paris</span><span>By Pastry Chef Sahil</span><span><a href="#contact">Contact</a> · <a href="#faq">FAQ</a></span></div>
  </footer>;
}

function Overlay({ type, close, notify }) {
  const [query, setQuery] = useState('');
  const drawerRef = useFocusTrap(Boolean(type), close);
  if (!type) return null;
  return <div ref={drawerRef} className="overlay" role="dialog" aria-modal="true" aria-label={type === 'search' ? 'Search Petit Paris' : 'Order bag'}><button className="overlay__backdrop" onClick={close} aria-label="Close"/><aside className="drawer"><div className="drawer__head"><h2>{type === 'search' ? 'Find something sweet' : 'Your order bag'}</h2><button className="icon-button" onClick={close} aria-label="Close"><Icon name="close"/></button></div>{type === 'search' ? <><label htmlFor="search">Search the menu</label><div className="search-input"><Icon name="search"/><input id="search" autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="Try ‘cake’ or ‘gifting’"/></div><div className="search-results">{categories.filter(c=>c.name.toLowerCase().includes(query.toLowerCase())).map(c=><a href={`#product/${c.slug}`} onClick={close} key={c.slug}>{c.name}<Icon name="arrow"/></a>)}</div></> : <div className="empty-bag"><Icon name="bag" size={42}/><h3>Nothing in the bag yet.</h3><p>Live products and prices are still waiting for the verified store catalogue.</p><a className="button button--primary" href="#menu" onClick={close}>Explore the menu <Icon name="arrow"/></a></div>}</aside></div>;
}

function App() {
  const getRoute = () => window.location.hash.replace(/^#/, '') || 'home';
  const [route, setRoute] = useState(getRoute);
  const [overlay, setOverlay] = useState(null);
  const [toast, setToast] = useState('');
  const [selectedCity, setSelectedCity] = useState('Jodhpur');
  useEffect(() => { const h = () => { setRoute(getRoute()); window.scrollTo({top:0, behavior:'instant'}); }; window.addEventListener('hashchange', h); return () => window.removeEventListener('hashchange', h); }, []);
  const notify = msg => { setToast(msg); window.clearTimeout(window.__petitToast); window.__petitToast = window.setTimeout(() => setToast(''), 4200); };
  const page = useMemo(() => {
    if (route.startsWith('product/')) return <ProductPage slug={route.split('/')[1]}/>;
    const pages = {
      home: <Home selectedCity={selectedCity} setSelectedCity={setSelectedCity} notify={notify}/>,
      menu: <MenuPage/>, story: <StoryPage/>, locations: <Locations full/>, catering: <CateringPage/>, gifting: <GiftingPage/>, journal: <JournalPage/>,
      order: <OrderPage selectedCity={selectedCity} setSelectedCity={setSelectedCity} notify={notify}/>, faq: <FAQPage/>, contact: <ContactPage/>,
    };
    return pages[route] || <NotFound/>;
  }, [route, selectedCity]);
  return <><Header route={route} onSearch={() => setOverlay('search')} onBag={() => setOverlay('bag')}/><main id="main-content">{page}</main><Footer/><Overlay type={overlay} close={() => setOverlay(null)} notify={notify}/><div className={`toast ${toast ? 'toast--show' : ''}`} role="status" aria-live="polite"><Icon name="check"/>{toast}</div></>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
