"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Home() {
  const [user, setUser] = useState<any>(null);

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
  }

  return (
    <main className="site">
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; background: #080809; color: white; font-family: Arial, sans-serif; }
        .site { min-height: 100vh; background: radial-gradient(ellipse at 50% 0%, #401014 0%, #10090b 42%, #080809 75%); }
        .nav { height: 78px; display:flex; align-items:center; justify-content:space-between; padding: 0 7%; border-bottom:1px solid #ffffff16; }
        .logo { font-size:25px; font-weight:900; letter-spacing:3px; }
        .logo span { color:#ed2939; }
        .links { display:flex; gap:30px; color:#aaa; font-size:12px; letter-spacing:1px; }
        .links a { color:inherit; text-decoration:none; }
        .hero { min-height:540px; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:80px 20px; }
        .tag { color:#ef3846; letter-spacing:5px; font-size:11px; font-weight:bold; }
        h1 { font-size:clamp(48px, 9vw, 100px); letter-spacing:7px; margin:25px 0 12px; font-weight:900; }
        h1 span { color:#e52b3b; }
        .subtitle { color:#aaa; font-size:16px; line-height:1.8; max-width:600px; }
        .actions { display:flex; gap:14px; margin-top:35px; flex-wrap:wrap; justify-content:center; }
        .btn { padding:16px 27px; border:1px solid #e52b3b; text-decoration:none; color:white; font-size:12px; font-weight:bold; letter-spacing:1px; }
        .primary { background:#d51e30; box-shadow:0 0 25px #d51e3040; }
        .secondary { background:#ffffff08; }
        .section { padding:65px 7%; }
        .section-title { font-size:27px; letter-spacing:3px; margin-bottom:10px; }
        .section-desc { color:#888; font-size:13px; margin-bottom:35px; }
        .servers { display:grid; grid-template-columns:repeat(3,1fr); gap:20px; }
        .server { min-height:210px; padding:28px; background:linear-gradient(145deg,#211316,#101012); border:1px solid #ffffff17; position:relative; overflow:hidden; }
        .server:after { content:""; position:absolute; width:140px; height:140px; border-radius:50%; background:#d51e3012; right:-40px; bottom:-60px; }
        .server h3 { font-size:25px; letter-spacing:3px; margin:0 0 12px; }
        .server p { color:#999; font-size:13px; line-height:1.7; }
        .status { color:#ed3948; font-size:10px; letter-spacing:2px; font-weight:bold; }
        .footer { border-top:1px solid #ffffff17; padding:30px 7%; color:#777; font-size:11px; display:flex; justify-content:space-between; gap:15px; flex-wrap:wrap; }
        @media(max-width:700px) {
          .nav { padding:0 5%; height:65px; }
          .links { gap:12px; font-size:9px; }
          .logo { font-size:19px; }
          .hero { min-height:480px; }
          .subtitle { font-size:14px; }
          .servers { grid-template-columns:1fr; }
          .section { padding:45px 5%; }
          .footer { padding:25px 5%; }
        }
      `}</style>

      <header className="nav">
        <div className="logo">RP<span> PROJECT</span></div>
        <nav className="links">
          <a href="#servers">СЕРВЕРЫ</a>
          <a href="#about">О ПРОЕКТЕ</a>
          <a href="#news">НОВОСТИ</a>
        {user ? <>
    <a href="/account" style={{color:"white",padding:"10px 14px"}}>ЛИЧНЫЙ КАБИНЕТ</a>
    <button onClick={handleLogout} style={{background:"#e52b3b",color:"white",padding:"10px 16px",borderRadius:"8px",fontWeight:"bold"}}>ВЫЙТИ</button>
    </> : <>
    <a href="/login" style={{color:"white",padding:"10px 14px"}}>ВОЙТИ</a>
    <a href="/register" style={{background:"#e52b3b",color:"white",padding:"10px 16px",borderRadius:"8px",fontWeight:"bold"}}>РЕГИСТРАЦИЯ</a>
    </>}
  </nav>
      </header>

      <section className="hero">
        <div className="tag">NEXT GENERATION ROLEPLAY</div>
        <h1>YOUR STORY <span>STARTS HERE</span></h1>
        <p className="subtitle">
          Открой для себя мир реалистичного RolePlay.
          Создай персонажа, найди своё место в городе
          и напиши собственную историю.
        </p>
        <div className="actions">
          <a className="btn primary" href="#servers">ВЫБРАТЬ СЕРВЕР</a>
          <a className="btn secondary" href="#about">О ПРОЕКТЕ</a>
        </div>
      </section>

      <section className="section" id="servers">
        <div className="section-title">OUR <span style={{color:"#e52b3b"}}>WORLDS</span></div>
        <p className="section-desc">ВЫБЕРИ СВОЙ МИР И НАЧНИ НОВУЮ ЖИЗНЬ</p>
        <div className="servers">
          <a href="/servers/phoenix" className="server block">
            <div className="status">● COMING SOON</div>
            <h3>PHOENIX</h3>
            <p>Новый город. Новые возможности. Твоя история начинается здесь.</p>
          </a>
          <article className="server">
            <div className="status">● COMING SOON</div>
            <h3>ECLIPSE</h3>
            <p>Другой мир, новые знакомства и собственный путь к успеху.</p>
          </article>
          <article className="server">
            <div className="status">● COMING SOON</div>
            <h3>LEGACY</h3>
            <p>Создай свою репутацию и оставь след в истории города.</p>
          </article>
        </div>
      </section>

      <section className="section" id="about">
        <div className="section-title">ABOUT <span style={{color:"#e52b3b"}}>PROJECT</span></div>
        <p className="section-desc">
          Реалистичный RolePlay, открытый мир, развитие персонажа
          и взаимодействие с другими игроками.
        </p>
      </section>

      <footer className="footer" id="news">
        <span>© 2026 RP PROJECT. ALL RIGHTS RESERVED.</span>
        <span>YOUR STORY STARTS HERE.</span>
      </footer>
    </main>
  );
}
