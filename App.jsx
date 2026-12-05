import React, { useEffect, useMemo, useState } from "react";
import { Crown, Home, Mic, Music2, Search, Settings, Trophy, Gamepad2, Users, Play, Pause, Headphones, Video } from "lucide-react";
import import { supabase } from "./supabase";

const tg = window.Telegram?.WebApp;

export default function App() {
  const [tab, setTab] = useState("home");
  const [identity, setIdentity] = useState(null);
  const [status, setStatus] = useState("در حال بررسی اتصال…");
  const [query, setQuery] = useState("");
  const [mediaMode, setMediaMode] = useState("music");
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    tg?.ready();
    tg?.expand();
    const initData = tg?.initData;
    if (!initData) {
      setStatus("برای ورود، مینی‌اپ را از داخل ربات تلگرام باز کن.");
      return;
    }
    fetch("/api/telegram-auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ initData })
    })
      .then(async r => {
        const data = await r.json();
        if (!r.ok) throw new Error(data.error || "ورود ناموفق بود");
        setIdentity(data.user);
        setStatus("اتصال تلگرام تأیید شد");
      })
      .catch(e => setStatus(e.message));
  }, []);

  const dbStatus = useMemo(() => supabase ? "اتصال Supabase پیکربندی شده" : "کلیدهای Supabase هنوز تنظیم نشده‌اند", []);
  const nav = [
    ["home", Home, "خانه"], ["voice", Mic, "اتاق صوتی"],
    ["games", Gamepad2, "بازی‌ها"], ["rank", Trophy, "رتبه‌بندی"],
    ["settings", Settings, "تنظیمات"]
  ];

  return <main className="shell">
    <header className="topbar">
      <div className="brand"><span className="crown"><Crown size={22}/></span><div><b>ROYAL</b><small>VOICE COMMUNITY</small></div></div>
      <div className="online"><i/> {identity ? "متصل به تلگرام" : "ROYAL"}</div>
    </header>

    <section className="welcome">
      <div className="eyebrow">WELCOME TO THE KINGDOM</div>
      <h1>قلمرو <em>ROYAL</em></h1>
      <p>ارتباط، موسیقی و سرگرمی در یک اتاق</p>
      <div className="statusline">{status}</div>
      <div className="statusline muted">{dbStatus}</div>
    </section>

    {tab === "home" && <section className="panel">
      <div className="panel-title"><span>دسترسی سریع</span><Crown size={18}/></div>
      <div className="quick-grid">
        <button onClick={() => setTab("voice")}><Mic/><b>اتاق صوتی</b><small>ورود به گفت‌وگو</small></button>
        <button onClick={() => setTab("games")}><Gamepad2/><b>بازی‌ها</b><small>سرگرمی گروهی</small></button>
        <button onClick={() => setTab("rank")}><Trophy/><b>رتبه‌بندی</b><small>امتیاز کاربران</small></button>
      </div>
    </section>}

    {tab === "voice" && <section className="panel voice-panel">
      <div className="panel-title"><span>اتاق صوتی ROYAL</span><Users size={18}/></div>
      <div className="room-empty"><div className="mic-orb"><Mic size={30}/></div><h2>اتاق صوتی</h2><p>برای فعال‌شدن تماس واقعی، اتصال LiveKit و تابع صدور توکن باید تنظیم شود.</p><span className="tag">LIVEKIT NOT CONFIGURED</span></div>
      <div className="media-box">
        <div className="panel-title"><span>مرکز موسیقی و ویدئو</span><Headphones size={18}/></div>
        <div className="switcher">
          <button className={mediaMode==="music"?"active":""} onClick={()=>setMediaMode("music")}><Music2 size={16}/> موسیقی</button>
          <button className={mediaMode==="video"?"active":""} onClick={()=>setMediaMode("video")}><Video size={16}/> ویدئو</button>
        </div>
        <div className="searchbar"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={mediaMode==="music"?"جست‌وجوی نام آهنگ یا خواننده":"جست‌وجوی ویدئو"}/><button onClick={()=>setStatus("برای جست‌وجوی واقعی باید منبع رسانه و API مجاز متصل شود.")}>بگرد</button></div>
        <div className="player">
          <div className="cover"><Crown size={28}/></div>
          <div className="track"><b>پخش‌کننده ROYAL</b><small>هنوز محتوایی انتخاب نشده</small><div className="progress"><i/></div><div className="times"><span>۰:۰۰</span><span>۰:۰۰</span></div></div>
          <button className="play" onClick={()=>setPlaying(v=>!v)} aria-label="play"><Play size={19}/></button>
        </div>
        <p className="hint">این بخش فعلاً پوسته رابط کاربری است؛ پخش واقعی و همگام‌سازی پس از اتصال سرویس رسانه و سرور فعال می‌شود.</p>
      </div>
    </section>}

    {tab === "games" && <section className="panel"><div className="panel-title">بازی‌ها <Gamepad2/></div><p className="placeholder">بخش بازی‌ها پس از اتصال منطق و امتیازدهی پیاده‌سازی می‌شود.</p></section>}
    {tab === "rank" && <section className="panel"><div className="panel-title">رتبه‌بندی <Trophy/></div><p className="placeholder">هنوز داده‌ای برای نمایش دریافت نشده است.</p></section>}
    {tab === "settings" && <section className="panel"><div className="panel-title">تنظیمات <Settings/></div><p className="placeholder">تنظیمات حساب و اعلان‌ها در مرحله بعد متصل می‌شوند.</p></section>}

    <nav className="bottom-nav">{nav.map(([id, Icon, label])=><button key={id} className={tab===id?"selected":""} onClick={()=>setTab(id)}><Icon size={20}/><small>{label}</small></button>)}</nav>
  </main>;
}
