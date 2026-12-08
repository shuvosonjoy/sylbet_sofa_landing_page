import { useEffect, useMemo, useRef, useState } from "react";
import { CONTACT, CATS, SOFAS, TEXT, BANNER_IMG } from "./data.js";

const FbIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-.9.4-1.7 1.8-1.7h1.6V3.9S15.6 3.6 14.2 3.6c-2.9 0-4.5 1.7-4.5 4.7v2.2H7v3.3h2.7V22z" /></svg>
);
const WaIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.1-1.3A10 10 0 1 0 12 2zm5.2 14.1c-.2.6-1.3 1.2-1.800 1.2-.5.1-1 .2-3.300-.7-2.800-1.2-4.600-4-4.700-4.200-.1-.2-1.100-1.500-1.100-2.800s.7-2 1-2.300c.2-.3.500-.3.700-.3h.5c.2 0 .4 0 .6.500l.9 2.100c.1.2.1.400 0 .5l-.4.600c-.1.2-.3.300-.1.600.2.300.8 1.3 1.700 2.100 1.100 1 2.100 1.3 2.400 1.500.3.100.5.100.6-.1l.9-1c.2-.3.400-.2.600-.1l2 .9c.3.100.5.200.5.400.1.100.1.700-.1 1.3z" /></svg>
);
const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M6.6 10.800a15 15 0 0 0 6.600 6.600l2.200-2.200c.3-.3.700-.4 1-.2 1.100.4 2.300.6 3.600.6.600 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.500c.6 0 1 .4 1 1 0 1.3.2 2.500.6 3.600.1.3 0 .7-.2 1z" /></svg>
);

function Carousel({ lang, count }) {
  const track = useRef(null);
  const paused = useRef(false);
  const [i, setI] = useState(0);
  const n = SOFAS.length;

  const go = (idx) => {
    const el = track.current;
    if (!el) return;
    const k = (idx + n) % n;
    el.scrollTo({ left: k * el.clientWidth, behavior: "smooth" });
  };
  const onScroll = () => {
    const el = track.current;
    setI(Math.round(el.scrollLeft / el.clientWidth));
  };
  useEffect(() => {
    const id = setInterval(() => { if (!paused.current) go(i + 1); }, 4000);
    return () => clearInterval(id);
  });

  return (
    <div className="carousel" onMouseEnter={() => (paused.current = true)} onMouseLeave={() => (paused.current = false)} onTouchStart={() => (paused.current = true)} onTouchEnd={() => setTimeout(() => (paused.current = false), 6000)}>
      <div className="track" ref={track} onScroll={onScroll}>
        {SOFAS.map((s, k) => (
          <figure className="slide" key={s.src}>
            <img className="bg" src={s.src} alt="" aria-hidden="true" loading={k < 2 ? "eager" : "lazy"} draggable="false" />
            <img className="fg" src={s.src} alt={s.title[lang]} loading={k < 2 ? "eager" : "lazy"} draggable="false" />
          </figure>
        ))}
      </div>
      <button className="cnav prev" onClick={() => go(i - 1)} aria-label="Previous">‹</button>
      <button className="cnav next" onClick={() => go(i + 1)} aria-label="Next">›</button>
      <div className="ccap"><strong>{SOFAS[i]?.title[lang]}</strong><span>{count(i + 1, n)}</span></div>
    </div>
  );
}

function Lightbox({ list, idx, setIdx, lang, t, wa }) {
  const n = list.length;
  const s = list[idx];
  useEffect(() => {
    const k = (e) => {
      if (e.key === "Escape") setIdx(null);
      if (e.key === "ArrowRight") setIdx((idx + 1) % n);
      if (e.key === "ArrowLeft") setIdx((idx - 1 + n) % n);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  });
  return (
    <div className="lb" onClick={() => setIdx(null)}>
      <div className="lb-box" onClick={(e) => e.stopPropagation()}>
        <button className="lb-x" onClick={() => setIdx(null)} aria-label="Close">×</button>
        <img src={s.src} alt={s.title[lang]} />
        <div className="lb-cap">
          <strong>{s.title[lang]}</strong>
          <a className="btn solid" href={wa(s.title[lang])} target="_blank" rel="noreferrer"><WaIcon /> {t.wa}</a>
        </div>
        <button className="lb-nav l" onClick={() => setIdx((idx - 1 + n) % n)} aria-label="Previous">‹</button>
        <button className="lb-nav r" onClick={() => setIdx((idx + 1) % n)} aria-label="Next">›</button>
      </div>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState("bn");
  const [cat, setCat] = useState("carpet");
  const [all, setAll] = useState(false);
  const [open, setOpen] = useState(null);
  const t = TEXT[lang];

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  const list = useMemo(() => (cat === "all" ? SOFAS : SOFAS.filter((s) => s.cat === cat)), [cat]);
  const shown = all ? list : list.slice(0, 8);
  const wa = (title) => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(t.msg(title))}`;
  const pick = (id) => { setCat(id); setAll(false); };

  return (
    <div className={`page ${lang}`}>
      <header className="nav" id="home">
        <a className="logo" href="#home"><img src="/sofas/logo.png" alt="SYLBET" /><span>SYLBET</span></a>
        <nav className="links">
          <a href="#home">{t.nav.home}</a>
          <a href="#catalog">{t.nav.catalog}</a>
          <a href="#about">{t.nav.about}</a>
          <a href="#contact">{t.nav.contact}</a>
        </nav>
        <div className="right">
          <div className="toggle">
            <button className={lang === "bn" ? "on" : ""} onClick={() => setLang("bn")}>বাংলা</button>
            <button className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>EN</button>
          </div>
          <a className="ic" href={CONTACT.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><FbIcon /></a>
          <a className="ic" href={wa()} target="_blank" rel="noreferrer" aria-label="WhatsApp"><WaIcon /></a>
          <a className="ic" href={`tel:${CONTACT.phone}`} aria-label="Call"><PhoneIcon /></a>
        </div>
      </header>

      <section className="hero">
        <h1 className="script">{t.headline}</h1>
        <Carousel lang={lang} count={(a, b) => `${a} / ${b}`} />
      </section>

      <section className="catalog" id="catalog">
        <h2 className="script">{t.catalogTitle}</h2>
        <div className="tabs" role="tablist">
          {CATS.map((c) => (
            <button key={c.id} role="tab" aria-selected={cat === c.id} className={cat === c.id ? "on" : ""} onClick={() => pick(c.id)}>{c[lang]}</button>
          ))}
        </div>
        <div className="grid">
          {shown.map((s, k) => (
            <button className="tile" key={s.src} onClick={() => setOpen(k)} aria-label={s.title[lang]}>
              <div className="frame">
                <img className="bg" src={s.src} alt="" aria-hidden="true" loading="lazy" />
                <img className="fg" src={s.src} alt={s.title[lang]} loading="lazy" />
              </div>
              <span>{s.title[lang]}</span>
            </button>
          ))}
        </div>
        {list.length > 8 && (
          <button className="more" onClick={() => setAll(!all)}>{all ? t.less : t.more}</button>
        )}
      </section>

      <section className="about" id="about">
        <h2 className="script">{t.aboutTitle}</h2>
        <div className="about-text">
          <p className="lead">{t.about[0]}</p>
          {t.about.slice(1).map((p, k) => <p key={k}>{p}</p>)}
        </div>
        <div className="types">
          <b>{t.types}:</b>
          {t.typeList.map((x) => <span key={x}>{x}</span>)}
        </div>
        <img className="mark" src="/sofas/logo.png" alt="" />
      </section>

      <section className="quote">
        <span className="qmark">“</span>
        <div>
          <p>{t.quote}</p>
          <small>{t.quoteBy}</small>
          <ul>{t.feats.map((f) => <li key={f}>{f}</li>)}</ul>
        </div>
      </section>

      <div className="banner"><img src={BANNER_IMG} alt="" loading="lazy" /></div>

      <footer className="foot" id="contact">
        <div className="foot-in">
          <div className="fbrand">
            <img src="/sofas/logo.png" alt="SYLBET" />
            <p>{t.footer}</p>
          </div>
          <div>
            <h4>{t.quick}</h4>
            <a href="#home">{t.nav.home}</a>
            <a href="#catalog">{t.nav.catalog}</a>
            <a href="#about">{t.nav.about}</a>
            <a href="#contact">{t.nav.contact}</a>
          </div>
          <div>
            <h4>{t.find}</h4>
            <a href={CONTACT.facebook} target="_blank" rel="noreferrer">Facebook</a>
            <a href={wa()} target="_blank" rel="noreferrer">WhatsApp</a>
            <a href={`tel:${CONTACT.phone}`}>{CONTACT.phoneDisplay}</a>
          </div>
          <div className="order">
            <h4>{t.order}</h4>
            <p>{t.orderText}</p>
            <a className="btn light" href={wa()} target="_blank" rel="noreferrer"><WaIcon /> {t.wa}</a>
            <a className="btn ghost" href={`tel:${CONTACT.phone}`}><PhoneIcon /> {t.call}</a>
          </div>
        </div>
      </footer>

      <div className="bar">
        <a className="btn solid" href={wa()} target="_blank" rel="noreferrer"><WaIcon /> {t.wa}</a>
        <a className="btn call" href={`tel:${CONTACT.phone}`}><PhoneIcon /> {t.call}</a>
      </div>
      <a className="float" href={wa()} target="_blank" rel="noreferrer" aria-label="WhatsApp"><WaIcon /></a>

      {open !== null && <Lightbox list={shown} idx={open} setIdx={setOpen} lang={lang} t={t} wa={wa} />}
    </div>
  );
}