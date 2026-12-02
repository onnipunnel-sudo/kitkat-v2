import { useState } from 'react';
import { ArrowUpRight, Menu, X, Instagram, Facebook, Youtube, Play, Heart, Gift, Sparkles } from 'lucide-react';

const products = [
  { name: 'KitKat Classic', note: 'The original break', tag: 'TIMELESS', tone: 'classic', bars: 4 },
  { name: 'KitKat Chunky', note: 'A bigger kind of break', tag: 'GO BIG', tone: 'chunky', bars: 1 },
  { name: 'KitKat White', note: 'A smooth little escape', tag: 'SILKY', tone: 'white', bars: 2 },
  { name: 'KitKat Dark', note: 'Deep cocoa, bold break', tag: 'INTENSE', tone: 'dark', bars: 2 },
];

function Wafer({ tone = 'classic', large = false }: { tone?: string; large?: boolean }) {
  return <div className={`wafer wafer-${tone} ${large ? 'wafer-large' : ''}`} aria-label="Stylised chocolate wafer illustration">
    <div className="wafer-shadow" />
    <div className="wafer-body">
      <div className="wafer-top"><span>KITKAT</span></div>
      <div className="wafer-ridges"><i /><i /><i /><i /></div>
      <div className="wafer-side" />
    </div>
    <div className="wafer-crumb crumb-one" /><div className="wafer-crumb crumb-two" /><div className="wafer-crumb crumb-three" />
  </div>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);
  const jump = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setMenuOpen(false); };
  return <main>
    <header className="header">
      <a className="brand" href="#home" aria-label="KitKat home"><span className="brand-mark">KITKAT</span><small>HAVE A BREAK</small></a>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        <button onClick={() => jump('home')}>Home</button><button onClick={() => jump('products')}>Products</button><button onClick={() => jump('story')}>Our story</button><button onClick={() => jump('offers')}>Offers</button>
        <button className="nav-cta" onClick={() => jump('break')}>Find your break <ArrowUpRight size={15}/></button>
      </nav>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <section className="hero" id="home">
      <div className="hero-glow" />
      <div className="hero-copy">
        <p className="eyebrow"><span /> YOUR MOMENT. YOUR BREAK.</p>
        <h1>Have a break.<br/><em>Have a KitKat.</em></h1>
        <p className="hero-sub">A little pause can make a big difference. Unwrap a moment that's all yours.</p>
        <div className="hero-actions"><button className="button button-red" onClick={() => jump('products')}>Explore the range <ArrowUpRight size={17}/></button><button className="play-link" onClick={() => jump('story')}><span><Play size={13} fill="currentColor"/></span> Discover our story</button></div>
        <div className="hero-foot"><span>01 / 04</span><span className="hero-line"/><span>THE ORIGINAL BREAK</span></div>
      </div>
      <div className="hero-art">
        <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
        <span className="float-word word-one">CRUNCH.</span><span className="float-word word-two">UNWIND.</span>
        <Wafer large />
        <div className="hero-sticker">TAKE<br/>A BREAK<span>✳</span></div>
        <div className="hero-caption"><b>THE ICONIC<br/>CHOCOLATE BREAK</b><span>Since 1935</span></div>
      </div>
      <div className="hero-bottom"><span>GOOD THINGS COME TO THOSE WHO BREAK</span><span>SCROLL TO EXPLORE ↓</span></div>
    </section>

    <section className="ticker" aria-label="KitKat slogan"><div>HAVE A BREAK <b>✳</b> HAVE A KITKAT <b>✳</b> MAKE TIME FOR YOU <b>✳</b> HAVE A BREAK <b>✳</b> HAVE A KITKAT <b>✳</b></div></section>

    <section className="perks">
      <div className="section-kicker">THE ART OF TAKING FIVE</div><h2>Small pause.<br/><em>Big feeling.</em></h2>
      <div className="perks-grid">
        <article><span className="perk-icon"><Heart/></span><h3>A moment for you</h3><p>Step away from the rush and make a little room for yourself.</p></article>
        <article><span className="perk-icon"><Gift/></span><h3>Share the good</h3><p>Pass a piece along. The best breaks are even better together.</p></article>
        <article><span className="perk-icon"><Sparkles/></span><h3>Make it count</h3><p>One familiar crunch. A fresh start to whatever comes next.</p></article>
      </div>
    </section>

    <section className="products" id="products">
      <div className="section-heading"><div><div className="section-kicker">MEET YOUR MATCH</div><h2>Choose your <em>break.</em></h2></div><p>Classic, chunky, smooth or intense.<br/>There's a KitKat moment for everyone.</p></div>
      <div className="product-grid">{products.map((p, i) => <article className={`product-card ${p.tone}`} key={p.name} onMouseEnter={() => setActive(i)}>
        <div className="product-top"><span>{p.tag}</span><span>0{i+1}</span></div><Wafer tone={p.tone}/><div className="product-info"><div><h3>{p.name}</h3><p>{p.note}</p></div><button aria-label={`Explore ${p.name}`} onClick={() => setActive(i)}><ArrowUpRight/></button></div>
      </article>)}</div>
      <div className="product-progress"><span>0{active+1} / 04</span><div><i style={{width: `${(active+1)*25}%`}}/></div><span>DISCOVER THE RANGE</span></div>
    </section>

    <section className="story" id="story">
      <div className="story-art"><div className="story-circle"><span>BREAK<br/>THE<br/>ROUTINE</span></div><Wafer tone="classic" large/><span className="story-scribble">A little joy<br/>goes a long way.</span></div>
      <div className="story-copy"><div className="section-kicker">A LITTLE HISTORY. A LOT OF JOY.</div><h2>It's more than<br/>a chocolate.<br/><em>It's a ritual.</em></h2><p>Since 1935, KitKat has been a reminder to pause, reset and enjoy the moment. Four fingers, one familiar crunch, and a reason to take five.</p><button className="button button-outline" onClick={() => jump('break')}>The story behind the break <ArrowUpRight size={17}/></button></div>
    </section>

    <section className="offer" id="offers">
      <div className="offer-pattern"/><div className="offer-copy"><div className="section-kicker">A GOOD THING IS WORTH SHARING</div><h2>Make someone's<br/><em>day a little sweeter.</em></h2><p>Send a little reminder to take a break. Good moments are better when they're shared.</p><button className="button button-light" onClick={() => jump('break')}>Spread the joy <ArrowUpRight size={17}/></button></div>
      <div className="offer-art"><div className="gift-box"><span>KITKAT</span><i>✳</i></div><div className="offer-burst">SHARE<br/>A BREAK</div></div>
    </section>

    <section className="newsletter" id="break"><div><div className="section-kicker">YOUR NEXT BREAK STARTS HERE</div><h2>Stay in the <em>loop.</em></h2><p>Little updates, fresh ideas and more reasons to take five.</p></div>
      <form onSubmit={e => {e.preventDefault(); if(email.includes('@')) setJoined(true);}}><label htmlFor="email">YOUR EMAIL ADDRESS</label><div className="email-row"><input id="email" type="email" required placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)}/><button type="submit" aria-label="Subscribe"><ArrowUpRight/></button></div><small>{joined ? 'Thanks — you’re on the list!' : 'By joining, you agree to receive occasional updates.'}</small></form>
    </section>

    <footer className="footer"><div className="footer-main"><a className="brand" href="#home"><span className="brand-mark">KITKAT</span><small>HAVE A BREAK</small></a><p>Make room for a little joy.<br/>Make room for a break.</p><div className="socials"><a href="https://www.instagram.com/kitkat/" aria-label="Instagram"><Instagram/></a><a href="https://www.facebook.com/KitKat/" aria-label="Facebook"><Facebook/></a><a href="https://www.youtube.com/@kitkat" aria-label="YouTube"><Youtube/></a></div></div><div className="footer-bottom"><span>© 2026 KITKAT-INSPIRED FAN CONCEPT</span><span>MADE FOR THE LOVE OF A GOOD BREAK</span><a href="#home">BACK TO TOP ↑</a></div><p className="disclaimer">Unofficial fan-made website concept. KitKat and related trademarks belong to their respective owners. Not affiliated with or endorsed by Nestlé.</p></footer>
  </main>;
}