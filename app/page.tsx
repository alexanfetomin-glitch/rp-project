"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Home() {
  const [user, setUser] = useState<any>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => setUser(session?.user ?? null)
    );
    return () => subscription.unsubscribe();
  }, []);

  async function handleLogout() {
    await supabase.auth.signOut();
    setUser(null);
    setMenuOpen(false);
  }

  return (
    <main className="avero-site">
      <header className="site-header">
        <a className="brand" href="/" aria-label="AVERO home">
          <span className="brand-mark">A</span>
          <span>AVERO</span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Открыть меню">
          <span></span><span></span><span></span>
        </button>
        <nav className={`site-nav ${menuOpen ? "is-open" : ""}`}>
          <a href="#servers" onClick={() => setMenuOpen(false)}>СЕРВЕРЫ</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>О ПРОЕКТЕ</a>
          <a href="#news" onClick={() => setMenuOpen(false)}>НОВОСТИ</a>
          {user ? <>
            <a className="nav-account" href="/account">ЛИЧНЫЙ КАБИНЕТ</a>
            <button className="nav-logout" onClick={handleLogout}>ВЫЙТИ</button>
          </> : <>
            <a className="nav-login" href="/login">ВОЙТИ</a>
            <a className="nav-register" href="/register">РЕГИСТРАЦИЯ</a>
          </>}
        </nav>
      </header>

      <section className="hero">
        <div className="hero-shade"></div>
        <div className="hero-content">
          <div className="eyebrow"><span></span> REALISTIC ROLEPLAY EXPERIENCE</div>
          <h1>ТВОЯ ИСТОРИЯ.<br /><em>ТВОИ ПРАВИЛА.</em></h1>
          <p>Добро пожаловать в AVERO RP — мир, где каждое решение имеет значение. Создай персонажа, найди своё место в городе и начни собственную историю.</p>
          <div className="hero-actions">
            <a className="button button-red" href="#servers">ВЫБРАТЬ СЕРВЕР <b>↗</b></a>
            <a className="button button-outline" href="#about">О ПРОЕКТЕ</a>
          </div>
        </div>
        <div className="hero-bottom"><span>OPEN WORLD · ROLEPLAY · COMMUNITY</span><span>01 / AVERO RP WORLD</span></div>
      </section>

      <section className="section servers-section" id="servers">
        <div className="section-heading">
          <div><div className="section-kicker">НАЙДИ СВОЙ ПУТЬ</div><h2>МИРЫ <span>AVERO</span></h2></div>
          <p>Разные города. Разные истории.<br />Одна большая вселенная.</p>
        </div>
        <div className="server-grid">
          <a href="/servers/phoenix" className="server-card server-featured">
            <div className="server-top"><span>01 / ОСНОВНОЙ МИР</span><span className="coming"><i></i> СКОРО</span></div>
            <div><h3>PHOENIX</h3><p>Большой город возможностей. Построй карьеру, создай бизнес или выбери собственный путь.</p></div>
            <span className="server-arrow">↗</span>
          </a>
          <article className="server-card">
            <div className="server-top"><span>02 / НОВЫЙ МИР</span><span className="coming"><i></i> СКОРО</span></div>
            <div><h3>ECLIPSE</h3><p>Новые знакомства, новые возможности и совершенно другая история.</p></div>
            <span className="server-arrow">↗</span>
          </article>
          <article className="server-card">
            <div className="server-top"><span>03 / КЛАССИКА</span><span className="coming"><i></i> СКОРО</span></div>
            <div><h3>LEGACY</h3><p>Оставь свой след в городе и создай репутацию, которую запомнят.</p></div>
            <span className="server-arrow">↗</span>
          </article>
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-label">О ПРОЕКТЕ / AVERO RP</div>
        <div className="about-copy">
          <h2>НЕ ПРОСТО ИГРА.<br /><span>ТВОЯ НОВАЯ ЖИЗНЬ.</span></h2>
          <p>AVERO — это пространство для историй, которые создают сами игроки. Развивай персонажа, знакомься, открывай бизнес, вступай во фракции и влияй на жизнь города.</p>
          <a href="/register" className="text-link">СТАТЬ ЧАСТЬЮ AVERO <span>↗</span></a>
        </div>
        <div className="about-index">AVERO<br />ROLEPLAY<br /><strong>2026</strong></div>
      </section>

      <footer className="site-footer" id="news">
        <a className="footer-brand" href="/">AVERO<span>.</span></a>
        <span>ТВОЯ ИСТОРИЯ НАЧИНАЕТСЯ ЗДЕСЬ.</span>
        <span>© 2026 AVERO RP. ALL RIGHTS RESERVED.</span>
      </footer>
    </main>
  );
}
