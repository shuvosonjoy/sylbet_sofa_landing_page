import { useEffect, useRef, useState } from "react";
import { CONTACT, SOFAS, TEXT } from "./data.js";

function Carousel({ t, lang }) {
  const track = useRef(null);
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

  // auto-slide every 4s, paused while the user touches or hovers
  const paused = useRef(false);
  useEffect(() => {
    const id = setInterval(() => {
      if (!paused.current) go(i + 1);
    }, 4000);
    return () => clearInterval(id);
  });

  return (
    <div className="carousel-wrap">
    <div
      className="carousel"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onTouchStart={() => (paused.current = true)}
    >
      <div className="track" ref={track} onScroll={onScroll}>
        {SOFAS.map((s, k) => (
          <figure className="slide" key={s.src}>
            {/* blurred copy fills the empty space; the real photo is shown in full on top */}
            <img className="bg" src={s.src} alt="" aria-hidden="true" loading={k < 2 ? "eager" : "lazy"} draggable="false" />
            <img
              className="fg"
              src={s.src}
              alt={s.title[lang]}
              loading={k < 2 ? "eager" : "lazy"}
              decoding="async"
              draggable="false"
            />
          </figure>
        ))}
      </div>

      <button className="nav prev" onClick={() => go(i - 1)} aria-label="Previous">‹</button>
      <button className="nav next" onClick={() => go(i + 1)} aria-label="Next">›</button>

    </div>
      <div className="caption">
        <strong>{SOFAS[i]?.title[lang]}</strong>
        <span>{t.count(i + 1, n)}</span>
      </div>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem("lang") || "bn";
    } catch {
      return "bn";
    }
  });
  const t = TEXT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("lang", lang);
    } catch {}
  }, [lang]);

  const wa = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(t.msg)}`;

  return (
    <div className={`page ${lang === "bn" ? "bn" : ""}`}>
      <header className="top">
        <span className="brand">{t.brand}</span>
        <div className="toggle" role="group" aria-label="Language">
          <button className={lang === "bn" ? "on" : ""} onClick={() => setLang("bn")}>বাংলা</button>
          <button className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>EN</button>
        </div>
      </header>

      <section className="hero">
        <p className="tag">{t.heroTag}</p>
        <h1>{t.heroTitle}</h1>
        <p className="sub">{t.heroSub}</p>
      </section>

      <Carousel t={t} lang={lang} />

      <div className="actions">
        <a className="btn primary" href={wa} target="_blank" rel="noreferrer">{t.cta}</a>
        <a className="btn ghost" href={`tel:${CONTACT.phoneDisplay.replace(/[^0-9+]/g, "")}`}>{t.ctaCall}</a>
      </div>

      <section className="why">
        <h2>{t.whyTitle}</h2>
        <div className="grid">
          {t.features.map((f) => (
            <div className="card" key={f.t}>
              <span className="icon">{f.icon}</span>
              <h3>{f.t}</h3>
              <p>{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="order">
        <h2>{t.orderTitle}</h2>
        <p>{t.orderSub}</p>
        <a className="btn primary big" href={wa} target="_blank" rel="noreferrer">{t.cta}</a>
        <p className="phone">{CONTACT.phoneDisplay}</p>
      </section>

      <footer>
        <p>© SYLBET · {t.footer}</p>
        <a href={CONTACT.facebook} target="_blank" rel="noreferrer">Facebook</a>
      </footer>
    </div>
  );
}
