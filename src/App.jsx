import { useState, useEffect, useRef } from "react";
import "./App.css";
import logoUrl from "./assets/logo.png";
import avatarUrl from "./assets/avatar.jpg";

// ── i18n ──────────────────────────────────────────────
const T = {
  zh: {
    nav: ["簡歷", "技能", "經歷", "成就", "學歷", "關於我", "聯絡"],
    navIds: ["summary", "skills", "timeline", "achievements", "education", "about", "contact"],
    heroSub: "資深前端工程經理",
    heroTypes: ["資深前端工程經理", "工程組織建構者", "技術領導者", "Frontend Architecture Expert"],
    heroStats: ["15 年 Web 開發經驗", "5+ 年工程管理", "台北 Taipei"],
    heroBtns: ["查看經歷 ↓", "聯絡我"],
    summaryTitle: ["簡歷", "Summary"],
    summaryText: [
      "擁有 15 年 Web 開發經驗與 5+ 年前端工程管理經驗，專注於建立高效能工程組織與可擴展技術體系。曾從零建立 10 人前端團隊，主導 Monorepo、Design System 與跨產品線技術治理，並透過設計識才考核機制、OKR 與 Agile 流程，使團隊整體開發效率提升 40%。",
      "具備在高速成長 SaaS 環境中解決技術債、效能優化與產品標準化的實戰經驗，擅長將技術決策連結商業價值——任內主導 No-code Design Cloud 平台落地，導入康是美、寶雅等 10 家大型零售品牌，成為公司新業務營收引擎。下一個職涯階段，期望承擔技術總監（Director / Head of Frontend）等更高層級角色，整合工程治理、人才發展與商業策略。"
    ],
    skillsTitle: ["核心技能", "Core Skills"],
    skillCats: ["管理協作", "工程實踐", "前端技術", "後端技術", "雲與資料"],
    timelineTitle: ["工作經歷", "Work Experience"],
    achTitle: ["核心成就", "Key Achievements"],
    eduTitle: ["學歷與證照", "Education & Certifications"],
    eduDegree: "資訊工程系 學士",
    certTitle: "證照",
    aboutTitle: ["關於我", "About Me"],
    aboutText: [
      "我從工程實作出發，走向技術領導與組織經營。早期從 Flash / ActionScript 起步，逐步拓展至 JavaScript、Web 系統與跨平台應用，培養出扎實的工程基礎與快速學習新技術的能力。在健豪印刷時期晉升為 HTML5 Team Leader，首次體會到帶領團隊推動技術轉型的責任。",
      "加入 91APP 後，我的角色從資深工程師逐步轉型為技術管理者。期間經歷了團隊解體後的危機接手、從 0 重建 5 人團隊、再擴編至 10 人前端組織；主導 Monorepo、Design System 與 No-code 平台等基礎建設，並設計與 AppWorks School 的招募管道。在績效管理上，我願意做困難的決策——既能透過 PIP 給予改進機會，也敢於在必要時做出資遣判斷，以維持高標準的工程文化。",
      "我相信技術的價值在於創造可持續的影響力，而管理的核心是建立能持續產生價值的團隊。下一階段，我希望承擔總監（Director / Head of Frontend）等更高層級角色，整合工程治理、人才發展與商業策略。"
    ],
    contactTitle: ["聯絡方式", "Contact"],
    contactSub: "歡迎透過以下方式與我聯繫",
    contactLabels: ["電子信箱", "電話", "地點"],
  },
  en: {
    nav: ["Summary", "Skills", "Timeline", "Achievements", "Education", "About", "Contact"],
    navIds: ["summary", "skills", "timeline", "achievements", "education", "about", "contact"],
    heroSub: "Senior Frontend Engineering Manager",
    heroTypes: ["Senior Engineering Manager", "Engineering Org Builder", "Technical Leader", "Frontend Architecture Expert"],
    heroStats: ["15 yrs Web Dev", "5+ yrs Eng Management", "Taipei, Taiwan"],
    heroBtns: ["View Experience ↓", "Contact Me"],
    summaryTitle: ["Summary", "簡歷"],
    summaryText: [
      "Frontend engineering leader with 15+ years of web development experience and 5+ years of engineering management. Built a 10-person frontend organization from the ground up, established Monorepo and Design System governance, and designed a recruiting pipeline (with AppWorks School) that became the team's primary talent source. Drove a 40% lift in team delivery efficiency through OKR, Agile, and a strong code-review culture.",
      "Proven ability to translate technical decisions into business outcomes — most recently shipped Design Cloud, a no-code brand customization platform that onboarded 10 major retail brands (Cosmed, Poya, etc.) and became a new revenue engine. Targeting Director / Head of Frontend roles to bring engineering governance, talent development, and business strategy under one operating model."
    ],
    skillsTitle: ["Core Skills", "核心技能"],
    skillCats: ["Management", "Engineering", "Frontend", "Backend", "Cloud & Data"],
    timelineTitle: ["Work Experience", "工作經歷"],
    achTitle: ["Key Achievements", "核心成就"],
    eduTitle: ["Education & Certifications", "學歷與證照"],
    eduDegree: "B.S. in Computer Science",
    certTitle: "Certifications",
    aboutTitle: ["About Me", "關於我"],
    aboutText: [
      "I started from hands-on engineering and grew into technical leadership and organizational management. Beginning with Flash / ActionScript, I expanded into JavaScript, web systems, and cross-platform apps — building a solid engineering foundation and the ability to learn new technologies quickly. At Gainhow Printing, I was promoted to HTML5 Team Leader, experiencing for the first time the responsibility of leading a team through a technology transformation.",
      "After joining 91APP, my role gradually shifted from senior engineer to technical manager. I navigated a team-collapse crisis, rebuilt from 0 to 5 engineers, then scaled to a 10-person frontend organization. I led foundational work in Monorepo, Design System, and No-code platform, and designed the AppWorks School recruiting pipeline as a stable talent source. On performance management, I'm willing to make difficult decisions — giving improvement opportunities through PIPs while also being decisive about terminations when necessary to maintain a high engineering bar.",
      "I believe the value of technology lies in creating sustainable impact, and the core of management is building teams that continuously generate value. In my next chapter, I aim to take on Director / Head of Frontend roles, integrating engineering governance, talent development, and business strategy."
    ],
    contactTitle: ["Contact", "聯絡方式"],
    contactSub: "Feel free to reach out through the following channels",
    contactLabels: ["Email", "Phone", "Location"],
  }
};

const skillGroups = [
  { icon: "👥", tags: ["Engineering Org Design", "Hiring & Talent Pipeline", "AppWorks School", "OKR", "Tech Roadmap", "Code Review Culture", "Cross-functional Collaboration", "Budget & Tooling"] },
  { icon: "⚙️", tags: ["Monorepo (Lerna, Nx)", "Design System", "Web Vitals", "A/B Testing", "Webpack / Vite", "Jest / Cypress", "CI/CD", "Docker"] },
  { icon: "🖥", tags: ["React", "Angular", "Vue", "TypeScript", "Next.js", "Redux", "RxJS", "Tailwind CSS"] },
  { icon: "🔧", tags: ["Node.js", "Express", "Fastify", "Redis"] },
  { icon: "☁️", tags: ["AWS (S3, Lambda, CloudWatch)", "GCP", "DynamoDB", "MongoDB"] },
];

const timelineZh = [
  { period: "2024 – 2026", company: "91APP, Inc.", role: "資深技術經理", roleEn: "Senior Engineering Manager", points: ["管理 10 人前端團隊（含 1 Tech Lead、3 Senior），覆蓋前台、後台、共用元件庫、數據追蹤共 4 個核心 repo", "主導 Design Cloud 視覺化平台，導入康是美、寶雅等 10 家大型零售品牌，成為公司新業務營收引擎", "導入 AI 輔助 Code Review，PR 審查時間由 60 分鐘降至 15 分鐘（-75%），覆蓋率提升至 100%", "建立 PO / Engineering / Design / QA 四方協作流程，開發 Figma Plugin 自動轉換設計稿為前端樣板", "任內提拔 2 位工程師至 Senior、1 位至 Tech Lead"] },
  { period: "2020 – 2024", company: "91APP, Inc.", role: "技術經理", roleEn: "Engineering Manager", points: ["危機接手：前主管與整個團隊離職，從 0 重建 5 人團隊，穩定 Commerce / Marketing 兩大產品線，確保 1,000+ 客戶服務不中斷", "與 AppWorks School 合作設計識才系統：百人海選 → 8 人入職 → 6 位長期留任，新人 2 個月內可獨立交付", "四年招募 15 位工程師，主動離職率控制於約 5 人 / 4 年", "主導後台 Monorepo 架構與跨 5 個產品團隊共用的 Design System", "節省 ~NT$5 萬預算：以共用內部 Windows 開發環境取代 Parallels 授權"] },
  { period: "2018 – 2019", company: "91APP, Inc.", role: "主任工程師", roleEn: "Principal Engineer", points: ["主導 AngularJS → React + Redux 架構轉型，一年內完成 65 個官網頁面重構", "建立現代化前端技術體系並制定跨團隊統一開發規範"] },
  { period: "2016 – 2018", company: "91APP, Inc.", role: "資深前端工程師", roleEn: "Senior Frontend Engineer", points: ["主導新一代 SSR-based CMS 平台（React + Isomorphic），SEO 提升 80%、頁面效能提升 50%", "建立 7×24 維運監控機制，開發多語系自動翻譯工具支援海外市場"] },
  { period: "2015 – 2016", company: "優訊軟體科技公司", role: "資深前端工程師", roleEn: "Senior Frontend Engineer", points: ["以 EmberJS 開發遊戲大廳前端、AngularJS 開發後台管理系統", "擔任內部教育訓練講師協助團隊技術升級"] },
  { period: "2012 – 2015", company: "健豪印刷事業股份有限公司", role: "軟體工程師 / HTML5 Team Leader", roleEn: "Software Engineer", points: ["以 CreateJS 與 HTML Canvas 建構線上印刷編輯器 WebApp", "業界首創行動端 Web 編輯器，突破競品僅限桌機限制，推動印刷服務數位轉型"] },
  { period: "2011 – 2012", company: "思維工坊", role: "Flash 程式設計師", roleEn: "Flash Developer", points: ["以 ActionScript 3.0 與 PureMVC 開發 Facebook 社群遊戲", "負責任務系統與遊戲工具元件庫"] },
];

const timelineEn = [
  { period: "2024 – 2026", company: "91APP, Inc.", role: "Senior Engineering Manager", roleZh: "資深技術經理", points: ["Led 10-person frontend team (1 Tech Lead, 3 Seniors) across 4 core repos: storefront, admin, shared component library, and analytics tracking", "Co-defined and shipped Design Cloud, onboarding 10 major retail brands including Cosmed and Poya as a new revenue engine", "Rolled out AI-assisted code review across 4 repos, cutting average PR review time 60 → 15 min (−75%), raising coverage to 100%", "Built PO / Engineering / Design / QA collaboration flow; shipped a Figma Plugin to auto-generate page templates from design files", "Promoted 2 engineers to Senior and 1 to Tech Lead through structured mentoring"] },
  { period: "2020 – 2024", company: "91APP, Inc.", role: "Engineering Manager", roleZh: "技術經理", points: ["Crisis turnaround: rebuilt team from 0 to 5 engineers after previous lead and full team departed; stabilized Commerce & Marketing product lines without disrupting 1,000+ clients", "Designed AppWorks School talent pipeline: 100 candidates → 8 hires → 6 long-term contributors; new hires reached full productivity within 2 months", "Hired 15 engineers over 4 years; voluntary attrition ~5 over 4 years", "Built monorepo architecture for admin platform; co-created Design System adopted by 5 product teams", "Saved ~NT$50K: replaced Parallels licenses with shared internal Windows dev environment"] },
  { period: "2018 – 2019", company: "91APP, Inc.", role: "Principal Engineer", roleZh: "主任工程師", points: ["Led AngularJS → React + Redux migration, refactoring 65 storefront pages within one year", "Established modern, scalable frontend architecture with unified cross-team standards"] },
  { period: "2016 – 2018", company: "91APP, Inc.", role: "Senior Frontend Engineer", roleZh: "資深前端工程師", points: ["Shipped next-gen SSR-based CMS platform (React + Isomorphic): +80% SEO, +50% page rendering performance", "Built 7×24 monitoring and automated multilingual translation tool for overseas market expansion"] },
  { period: "2015 – 2016", company: "Unistar Software Technology", role: "Senior Frontend Engineer", roleZh: "資深前端工程師", points: ["Built game lobby (EmberJS) and admin system (AngularJS)", "Served as internal training instructor for team technology upskilling"] },
  { period: "2012 – 2015", company: "Gainhow Printing", role: "Software Engineer / HTML5 Team Leader", roleZh: "軟體工程師", points: ["Pioneered a mobile web printing editor using CreateJS and HTML Canvas", "First-of-its-kind mobile web editor, breaking competitors' desktop-only limitation"] },
  { period: "2011 – 2012", company: "Runewaker", role: "Flash Developer", roleZh: "Flash 程式設計師", points: ["Developed Facebook social games with ActionScript 3.0 and PureMVC", "Owned mission system and reusable component library"] },
];

const achZh = [
  { icon: "🚀", title: "No-code CMS 平台規模化落地", points: ["擔任 No-code CMS 平台主要開發負責人，主導前後端架構設計，與產品團隊共同定義商業策略", "2018 年主導平台成功上線，初期即導入 100 家企業客戶", "2019 年完成全面升級無縫切換，穩定承接 2,000+ 既有客戶", "2020 年支援關鍵客戶推出 PX GO 與「小時達」服務"] },
  { icon: "⚡", title: "雙 11 高流量備戰與維運體系建立", points: ["擔任大型電商活動前端維運負責人，導入 Grafana 即時監控", "設計熔斷機制（Circuit Breaker）與壓力測試流程", "系統最高承載量達 80,000 RPM，活動期間零服務中斷", "建立跨部門溝通 SOP 與維運教戰守則"] },
  { icon: "📱", title: "行動端數位印刷編輯器業界首創", points: ["帶領 2 人小組歷時 1 年，從零開發數位印刷線上編輯系統並成功上線", "率先推出 Web 行動版編輯器，突破競品僅限桌機限制", "建立公司明確的市場差異化優勢"] },
];

const achEn = [
  { icon: "🚀", title: "No-code CMS Platform at Scale", points: ["Led full-stack architecture of the No-code CMS platform, co-defining product direction and business strategy with the product team", "Launched in 2018 with 100 enterprise clients onboarded immediately", "Completed seamless full-platform upgrade in 2019, serving 2,000+ existing clients", "Supported PX GO and 'Hour Delivery' service launches for key clients in 2020"] },
  { icon: "⚡", title: "Double 11 High-Traffic Operations", points: ["Owned frontend operations for major e-commerce campaigns; introduced Grafana real-time monitoring", "Designed Circuit Breaker patterns and load testing workflows", "System peak throughput: 80,000 RPM with zero downtime during events", "Established cross-team communication SOP and ops runbook"] },
  { icon: "📱", title: "First Mobile Web Print Editor", points: ["Led a 2-person team over 1 year to build and launch an online print editing system from scratch", "Pioneered the industry's first mobile web editor, breaking the desktop-only constraint of competitors", "Established a clear market differentiation advantage for the company"] },
];

// ── Hooks ──────────────────────────────────────────────
function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(() => window.innerWidth <= breakpoint);
  useEffect(() => {
    const h = () => setIsMobile(window.innerWidth <= breakpoint);
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, [breakpoint]);
  return isMobile;
}

function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function useTypewriter(texts, speed = 75, pause = 2200) {
  const [display, setDisplay] = useState("");
  const [idx, setIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const cur = texts[idx % texts.length];
    const t = setTimeout(() => {
      if (!deleting) {
        setDisplay(cur.slice(0, charIdx + 1));
        if (charIdx + 1 === cur.length) setTimeout(() => setDeleting(true), pause);
        else setCharIdx(c => c + 1);
      } else {
        setDisplay(cur.slice(0, charIdx - 1));
        if (charIdx - 1 === 0) { setDeleting(false); setIdx(i => (i + 1) % texts.length); setCharIdx(0); }
        else setCharIdx(c => c - 1);
      }
    }, deleting ? speed / 2 : speed);
    return () => clearTimeout(t);
  }, [charIdx, deleting, idx, texts, speed, pause]);
  return display;
}

function FadeIn({ children, delay = 0, className = "", style = {} }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} className={className}
      style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(28px)", transition: `opacity 0.65s ease ${delay}s, transform 0.65s ease ${delay}s`, ...style }}>
      {children}
    </div>
  );
}

function scrollTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function Section({ id, children }) {
  return (
    <section id={id} style={{ width: "100%", padding: "80px 0" }}>
      <div style={{ maxWidth: 960, margin: "0 auto", padding: "0 28px" }}>
        {children}
      </div>
    </section>
  );
}

function SectionTitle({ main, sub }) {
  return (
    <div style={{ marginBottom: 48 }}>
      <p style={{ color: "#22d3ee", fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase", margin: "0 0 6px" }}>{sub}</p>
      <h2 style={{ color: "#f1f5f9", fontSize: 28, fontWeight: 700, margin: 0 }}>{main}</h2>
      <div style={{ marginTop: 12, height: 2, width: 48, background: "#22d3ee", borderRadius: 2 }} />
    </div>
  );
}

// ── NAV ───────────────────────────────────────────────
function Nav({ lang, setLang }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const t = T[lang];
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  const handleNavClick = (id) => { scrollTo(id); setMenuOpen(false); };
  return (
    <>
      <nav style={{
        position: "fixed", top: 0, width: "100%", zIndex: 100,
        background: scrolled ? "rgba(6,6,18,0.93)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(34,211,238,0.12)" : "1px solid transparent",
        transition: "background 0.4s, border-color 0.4s"
      }}>
        <div style={{ maxWidth: 960, margin: "0 auto", padding: "0 28px", height: 56, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ color: "#22d3ee", fontWeight: 700, letterSpacing: "0.2em", fontSize: 13 }}>JERRY TANG</span>
          <div className="nav-desktop" style={{ display: "flex", alignItems: "center", gap: 24 }}>
            {t.nav.map((n, i) => (
              <button key={n} onClick={() => handleNavClick(t.navIds[i])}
                style={{ background: "none", border: "none", cursor: "pointer", color: "#94a3b8", fontSize: 13, padding: 0, transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color = "#22d3ee"}
                onMouseLeave={e => e.target.style.color = "#94a3b8"}>
                {n}
              </button>
            ))}
            <button onClick={() => setLang(l => l === "zh" ? "en" : "zh")}
              style={{ background: "rgba(34,211,238,0.12)", border: "1px solid rgba(34,211,238,0.4)", borderRadius: 20, padding: "4px 12px", color: "#22d3ee", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
              {lang === "zh" ? "EN" : "中文"}
            </button>
          </div>
          <div className="nav-mobile" style={{ display: "none", alignItems: "center", gap: 12 }}>
            <button onClick={() => setLang(l => l === "zh" ? "en" : "zh")}
              style={{ background: "rgba(34,211,238,0.12)", border: "1px solid rgba(34,211,238,0.4)", borderRadius: 20, padding: "4px 12px", color: "#22d3ee", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
              {lang === "zh" ? "EN" : "中文"}
            </button>
            <button onClick={() => setMenuOpen(o => !o)}
              style={{ background: "none", border: "none", cursor: "pointer", color: "#22d3ee", fontSize: 22, padding: 0, lineHeight: 1 }}>
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>
      </nav>
      {menuOpen && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 99,
          background: "rgba(6,6,18,0.97)", backdropFilter: "blur(16px)",
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 32,
          paddingTop: 56
        }}>
          {t.nav.map((n, i) => (
            <button key={n} onClick={() => handleNavClick(t.navIds[i])}
              style={{ background: "none", border: "none", cursor: "pointer", color: "#f1f5f9", fontSize: 22, fontWeight: 700, padding: 0, letterSpacing: "0.05em" }}
              onMouseEnter={e => e.target.style.color = "#22d3ee"}
              onMouseLeave={e => e.target.style.color = "#f1f5f9"}>
              {n}
            </button>
          ))}
        </div>
      )}
    </>
  );
}

// ── HERO ──────────────────────────────────────────────
function HeroSection({ lang }) {
  const t = T[lang];
  const typed = useTypewriter(t.heroTypes, 75, 2200);
  return (
    <section id="hero" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(34,211,238,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(34,211,238,0.04) 1px,transparent 1px)", backgroundSize: "52px 52px", pointerEvents: "none" }} />
      <div style={{ textAlign: "center", padding: "0 24px", position: "relative", zIndex: 1 }}>
        <div style={{ margin: "0 auto 24px", width: 150, height: 150, borderRadius: "50%", border: "2px solid #22d3ee", boxShadow: "0 0 0 6px rgba(34,211,238,0.08)", overflow: "hidden", background: "#06060f" }}>
          <img src={logoUrl} alt="JERRYSTYLE Logo" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <p style={{ color: "#22d3ee", fontSize: 12, letterSpacing: "0.3em", textTransform: "uppercase", margin: "0 0 12px" }}>Frontend Engineering Leader</p>
        <h1 style={{ color: "#f8fafc", fontSize: "clamp(36px,6vw,64px)", fontWeight: 900, margin: "0 0 4px", letterSpacing: "-0.02em" }}>湯佳凱</h1>
        <h2 style={{ color: "#f1f5f9", fontSize: "clamp(24px,4vw,44px)", fontWeight: 700, margin: "0 0 20px" }}>Jerry Tang</h2>
        <div style={{ height: 36, marginBottom: 20 }}>
          <span style={{ color: "#67e8f9", fontSize: "clamp(14px,2vw,18px)", fontFamily: "monospace" }}>
            {typed}<span className="cursor-blink">|</span>
          </span>
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 20, flexWrap: "wrap", marginBottom: 32 }}>
          {t.heroStats.map(s => (
            <span key={s} style={{ color: "#94a3b8", fontSize: 13 }}>
              <span style={{ color: "#22d3ee" }}>· </span>{s}
            </span>
          ))}
        </div>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={() => scrollTo("timeline")}
            style={{ padding: "12px 28px", borderRadius: 30, border: "1.5px solid #22d3ee", background: "none", color: "#22d3ee", fontSize: 14, fontWeight: 600, cursor: "pointer" }}
            onMouseEnter={e => { e.target.style.background = "#22d3ee"; e.target.style.color = "#06060f"; }}
            onMouseLeave={e => { e.target.style.background = "none"; e.target.style.color = "#22d3ee"; }}>
            {t.heroBtns[0]}
          </button>
          <button onClick={() => scrollTo("contact")}
            style={{ padding: "12px 28px", borderRadius: 30, border: "1.5px solid #22d3ee", background: "#22d3ee", color: "#06060f", fontSize: 14, fontWeight: 600, cursor: "pointer" }}
            onMouseEnter={e => e.target.style.background = "#67e8f9"}
            onMouseLeave={e => e.target.style.background = "#22d3ee"}>
            {t.heroBtns[1]}
          </button>
        </div>
      </div>
      <button onClick={() => scrollTo("summary")} className="bounce-arrow" style={{ position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)", background: "none", border: "none", color: "#22d3ee", fontSize: 22, cursor: "pointer" }}>↓</button>
    </section>
  );
}

// ── SUMMARY ───────────────────────────────────────────
function SummarySection({ lang }) {
  const t = T[lang];
  return (
    <Section id="summary">
      <FadeIn><SectionTitle main={t.summaryTitle[0]} sub={t.summaryTitle[1]} /></FadeIn>
      <div className="summary-grid" style={{ display: "grid", gridTemplateColumns: "160px 1fr", gap: 32, alignItems: "start" }}>
        <FadeIn delay={0.1}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
            <div style={{ width: 140, height: 140, borderRadius: "50%", border: "2px solid rgba(34,211,238,0.5)", overflow: "hidden", flexShrink: 0 }}>
              <img src={avatarUrl} alt="Jerry Tang" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 15%" }} />
            </div>
            <div style={{ textAlign: "center" }}>
              <p style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 15, margin: "0 0 4px" }}>湯佳凱 Jerry Tang</p>
              <p style={{ color: "#22d3ee", fontSize: 12, margin: 0 }}>{lang === "zh" ? "資深前端工程經理" : "Sr. Eng. Manager"}</p>
            </div>
            <div style={{ width: "100%", borderRadius: 12, padding: "12px", border: "1px solid rgba(34,211,238,0.2)", background: "rgba(34,211,238,0.04)" }}>
              {[
                { l: lang === "zh" ? "經驗" : "Exp.", v: "15 yrs" },
                { l: lang === "zh" ? "管理" : "Mgmt", v: "5+ yrs" },
                { l: lang === "zh" ? "地點" : "Loc.", v: "Taipei" },
              ].map(({ l, v }) => (
                <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "4px 0", borderBottom: "1px solid rgba(34,211,238,0.08)" }}>
                  <span style={{ color: "#64748b", fontSize: 12 }}>{l}</span>
                  <span style={{ color: "#e2e8f0", fontSize: 12, fontWeight: 600 }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
        <FadeIn delay={0.15}>
          <div style={{ borderRadius: 16, padding: "28px 32px", border: "1px solid rgba(34,211,238,0.18)", background: "rgba(34,211,238,0.04)" }}>
            {t.summaryText.map((p, i) => (
              <p key={i} style={{ color: "#cbd5e1", lineHeight: 1.85, fontSize: 15, margin: i < t.summaryText.length - 1 ? "0 0 16px" : 0 }}>{p}</p>
            ))}
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}

// ── SKILLS ────────────────────────────────────────────
function SkillsSection({ lang }) {
  const t = T[lang];
  return (
    <Section id="skills">
      <FadeIn><SectionTitle main={t.skillsTitle[0]} sub={t.skillsTitle[1]} /></FadeIn>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: 16 }}>
        {skillGroups.map((g, i) => (
          <FadeIn key={i} delay={i * 0.07}>
            <div style={{ borderRadius: 16, padding: "22px 22px 20px", border: "1px solid rgba(34,211,238,0.18)", background: "rgba(34,211,238,0.04)", height: "100%", transition: "border-color 0.25s", boxSizing: "border-box" }}
              onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(34,211,238,0.55)"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(34,211,238,0.18)"}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <span style={{ fontSize: 20 }}>{g.icon}</span>
                <p style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 14, margin: 0 }}>{t.skillCats[i]}</p>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                {g.tags.map(tag => (
                  <span key={tag} style={{ padding: "4px 10px", borderRadius: 6, fontSize: 12, color: "#67e8f9", border: "1px solid rgba(34,211,238,0.25)", background: "rgba(34,211,238,0.07)", transition: "all 0.2s", cursor: "default" }}
                    onMouseEnter={e => { e.target.style.borderColor = "rgba(34,211,238,0.7)"; e.target.style.color = "#f1f5f9"; }}
                    onMouseLeave={e => { e.target.style.borderColor = "rgba(34,211,238,0.25)"; e.target.style.color = "#67e8f9"; }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}

// ── TIMELINE ──────────────────────────────────────────
function useSpotlight() {
  const sectionRef = useRef(null);
  const [spotY, setSpotY] = useState(0);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const winH = window.innerHeight;
      if (rect.top < winH && rect.bottom > 0) {
        setActive(true);
        const centerInSection = (winH * 0.42) - rect.top;
        setSpotY(Math.max(0, Math.min(centerInSection, rect.height)));
      } else {
        setActive(false);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return { sectionRef, spotY, active };
}

function TimelineCardWrapper({ item, lang, lit, cardRef }) {
  return (
    <div ref={cardRef} className="timeline-card" style={{
      borderRadius: 16, padding: "20px 22px",
      border: lit ? "1px solid rgba(34,211,238,0.65)" : "1px solid rgba(34,211,238,0.14)",
      background: lit ? "rgba(34,211,238,0.09)" : "rgba(34,211,238,0.03)",
      maxWidth: 380, width: "100%", boxSizing: "border-box",
      transition: "border-color 0.45s, background 0.45s, box-shadow 0.45s",
      boxShadow: lit ? "0 0 32px 0 rgba(34,211,238,0.12), inset 0 0 24px 0 rgba(34,211,238,0.06)" : "none",
      position: "relative", overflow: "hidden"
    }}>
      <span style={{ display: "inline-block", padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700, color: lit ? "#67e8f9" : "#22d3ee", border: "1px solid rgba(34,211,238,0.4)", background: "rgba(34,211,238,0.1)", marginBottom: 10 }}>{item.period}</span>
      <p style={{ color: "#64748b", fontSize: 11, margin: "0 0 3px" }}>{item.company}</p>
      <h3 style={{ color: lit ? "#f8fafc" : "#cbd5e1", fontWeight: 700, fontSize: 14, margin: "0 0 2px", transition: "color 0.4s" }}>{item.role}</h3>
      <p style={{ color: lit ? "#22d3ee" : "#0e7490", fontSize: 11, margin: "0 0 12px", transition: "color 0.4s" }}>{lang === "zh" ? item.roleEn : item.roleZh}</p>
      <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
        {item.points.map((p, j) => (
          <li key={j} style={{ display: "flex", gap: 8, marginBottom: 6, fontSize: 12, color: lit ? "#cbd5e1" : "#64748b", lineHeight: 1.6, transition: "color 0.4s" }}>
            <span style={{ color: "#22d3ee", flexShrink: 0, marginTop: 2 }}>▸</span>{p}
          </li>
        ))}
      </ul>
    </div>
  );
}

function TimelineItemFinal({ item, idx, lang, spotY, sectionRef }) {
  const cardRef = useRef(null);
  const [lit, setLit] = useState(false);
  const [fadeIn, setFadeIn] = useState(false);
  const [viRef, visible] = useInView(0.08);
  const isLeft = idx % 2 === 0;
  const isMobile = useIsMobile();

  useEffect(() => { if (visible) setFadeIn(true); }, [visible]);

  useEffect(() => {
    const card = cardRef.current;
    const sec = sectionRef.current;
    if (!card || !sec) return;
    const secRect = sec.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const cardTop = cardRect.top - secRect.top;
    const cardBot = cardTop + cardRect.height;
    setLit(spotY >= cardTop - 8 && spotY <= cardBot + 8);
  }, [spotY, sectionRef]);

  if (isMobile) {
    return (
      <div ref={el => { if (viRef) viRef.current = el; }}
        style={{
          display: "grid", gridTemplateColumns: "20px 1fr", gap: 0, marginBottom: 8,
          opacity: fadeIn ? 1 : 0,
          transform: fadeIn ? "translateX(0)" : "translateX(-20px)",
          transition: `opacity 0.6s ease ${idx * 0.06}s, transform 0.6s ease ${idx * 0.06}s`
        }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{
            width: 12, height: 12, borderRadius: "50%", border: "2px solid #22d3ee",
            background: lit ? "#22d3ee" : (fadeIn ? "rgba(34,211,238,0.3)" : "transparent"),
            marginTop: 22, zIndex: 2, flexShrink: 0,
            transition: "background 0.4s, box-shadow 0.4s",
            boxShadow: lit ? "0 0 12px 4px rgba(34,211,238,0.85)" : "none"
          }} />
          <div style={{ flex: 1, width: 1, background: "rgba(34,211,238,0.18)" }} />
        </div>
        <div style={{ padding: "0 0 0 12px" }}>
          <TimelineCardWrapper item={item} lang={lang} lit={lit} cardRef={cardRef} />
        </div>
      </div>
    );
  }

  return (
    <div ref={el => { if (viRef) viRef.current = el; }}
      style={{
        display: "grid", gridTemplateColumns: "1fr 32px 1fr", gap: 0, marginBottom: 8,
        opacity: fadeIn ? 1 : 0,
        transform: fadeIn ? "translateX(0)" : `translateX(${isLeft ? -32 : 32}px)`,
        transition: `opacity 0.6s ease ${idx * 0.06}s, transform 0.6s ease ${idx * 0.06}s`
      }}>
      <div style={{ padding: "0 20px 0 0", display: "flex", justifyContent: "flex-end" }}>
        {isLeft ? <TimelineCardWrapper item={item} lang={lang} lit={lit} cardRef={cardRef} /> : <div />}
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{
          width: 14, height: 14, borderRadius: "50%", border: "2px solid #22d3ee",
          background: lit ? "#22d3ee" : (fadeIn ? "rgba(34,211,238,0.3)" : "transparent"),
          marginTop: 22, zIndex: 2, flexShrink: 0,
          transition: "background 0.4s, box-shadow 0.4s",
          boxShadow: lit ? "0 0 16px 5px rgba(34,211,238,0.85)" : "none"
        }} />
        <div style={{ flex: 1, width: 1, background: "rgba(34,211,238,0.18)" }} />
      </div>
      <div style={{ padding: "0 0 0 20px" }}>
        {!isLeft ? <TimelineCardWrapper item={item} lang={lang} lit={lit} cardRef={cardRef} /> : <div />}
      </div>
    </div>
  );
}

function TimelineSection({ lang }) {
  const t = T[lang];
  const data = lang === "zh" ? timelineZh : timelineEn;
  const { sectionRef, spotY, active } = useSpotlight();
  const isMobile = useIsMobile();

  return (
    <Section id="timeline">
      <FadeIn><SectionTitle main={t.timelineTitle[0]} sub={t.timelineTitle[1]} /></FadeIn>
      <div ref={sectionRef} style={{ position: "relative" }}>
        {!isMobile && active && (
          <div style={{
            position: "absolute", left: "50%", top: Math.max(0, spotY - 180),
            transform: "translateX(-50%)", width: 2, height: 360,
            background: "linear-gradient(to bottom, transparent 0%, rgba(34,211,238,0.55) 35%, rgba(34,211,238,0.85) 50%, rgba(34,211,238,0.55) 65%, transparent 100%)",
            borderRadius: 2, pointerEvents: "none", zIndex: 3, transition: "top 0.05s linear"
          }} />
        )}
        {!isMobile && active && (
          <div style={{
            position: "absolute", left: "50%", top: Math.max(-8, spotY - 196),
            transform: "translateX(-50%)", zIndex: 4, pointerEvents: "none", transition: "top 0.05s linear"
          }}>
            <div style={{
              width: 22, height: 22, borderRadius: "50%",
              background: "radial-gradient(circle, #ffffff 10%, #67e8f9 45%, rgba(34,211,238,0.4) 75%, transparent 100%)",
              boxShadow: "0 0 18px 8px rgba(34,211,238,0.7), 0 0 40px 16px rgba(34,211,238,0.3)",
            }} />
          </div>
        )}
        {data.map((item, i) => (
          <TimelineItemFinal key={i} item={item} idx={i} lang={lang} spotY={spotY} sectionRef={sectionRef} />
        ))}
      </div>
    </Section>
  );
}

// ── ACHIEVEMENTS ──────────────────────────────────────
function AchievementsSection({ lang }) {
  const t = T[lang];
  const data = lang === "zh" ? achZh : achEn;
  return (
    <Section id="achievements">
      <FadeIn><SectionTitle main={t.achTitle[0]} sub={t.achTitle[1]} /></FadeIn>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 16 }}>
        {data.map((a, i) => (
          <FadeIn key={a.title} delay={i * 0.08}>
            <div style={{ borderRadius: 16, padding: "24px 22px", border: "1px solid rgba(34,211,238,0.18)", background: "rgba(34,211,238,0.04)", height: "100%", transition: "all 0.25s", boxSizing: "border-box" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(34,211,238,0.55)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(34,211,238,0.18)"; e.currentTarget.style.transform = "translateY(0)"; }}>
              <div style={{ fontSize: 28, marginBottom: 12 }}>{a.icon}</div>
              <h3 style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 14, marginBottom: 14, lineHeight: 1.4 }}>{a.title}</h3>
              <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
                {a.points.map((p, j) => (
                  <li key={j} style={{ display: "flex", gap: 8, marginBottom: 7, fontSize: 12, color: "#94a3b8", lineHeight: 1.65 }}>
                    <span style={{ color: "#22d3ee", flexShrink: 0, marginTop: 2 }}>▸</span>{p}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}

// ── EDUCATION ─────────────────────────────────────────
function EducationSection({ lang }) {
  const t = T[lang];
  return (
    <Section id="education">
      <FadeIn><SectionTitle main={t.eduTitle[0]} sub={t.eduTitle[1]} /></FadeIn>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 16 }}>
        {[
          { icon: "🎓", title: lang === "zh" ? "聖約翰科技大學" : "St. John's University", sub: lang === "zh" ? "St. John's University" : "聖約翰科技大學", detail: t.eduDegree, period: "2006 – 2010" },
          { icon: "📜", title: t.certTitle, items: ["Sun Certified Java Programmer (SCJP)", lang === "zh" ? "網頁設計技術士 丙級" : "Web Design Technician Certificate (Level C)"] }
        ].map((card, i) => (
          <FadeIn key={i} delay={i * 0.1}>
            <div style={{ borderRadius: 16, padding: "24px 26px", border: "1px solid rgba(34,211,238,0.18)", background: "rgba(34,211,238,0.04)", transition: "border-color 0.25s", boxSizing: "border-box" }}
              onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(34,211,238,0.5)"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(34,211,238,0.18)"}>
              <div style={{ fontSize: 26, marginBottom: 14 }}>{card.icon}</div>
              <h3 style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 15, margin: "0 0 4px" }}>{card.title}</h3>
              {card.sub && <p style={{ color: "#22d3ee", fontSize: 13, margin: "0 0 8px" }}>{card.sub}</p>}
              {card.detail && <p style={{ color: "#94a3b8", fontSize: 13, margin: "0 0 4px" }}>{card.detail}</p>}
              {card.period && <p style={{ color: "#64748b", fontSize: 12, margin: 0 }}>{card.period}</p>}
              {card.items && card.items.map(c => (
                <div key={c} style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 8 }}>
                  <span style={{ color: "#22d3ee", fontSize: 14, marginTop: 1 }}>✓</span>
                  <p style={{ color: "#cbd5e1", fontSize: 14, margin: 0 }}>{c}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}

// ── ABOUT ─────────────────────────────────────────────
function AboutSection({ lang }) {
  const t = T[lang];
  return (
    <Section id="about">
      <FadeIn><SectionTitle main={t.aboutTitle[0]} sub={t.aboutTitle[1]} /></FadeIn>
      <FadeIn delay={0.1}>
        <div style={{ borderRadius: 16, padding: "32px 36px", border: "1px solid rgba(34,211,238,0.18)", background: "rgba(34,211,238,0.04)" }}>
          {t.aboutText.map((p, i) => (
            <p key={i} style={{ color: "#cbd5e1", lineHeight: 1.9, fontSize: 15, margin: i < t.aboutText.length - 1 ? "0 0 18px" : 0 }}>{p}</p>
          ))}
        </div>
      </FadeIn>
    </Section>
  );
}

// ── CONTACT ───────────────────────────────────────────
function ContactSection({ lang }) {
  const t = T[lang];
  return (
    <Section id="contact">
      <FadeIn><SectionTitle main={t.contactTitle[0]} sub={t.contactTitle[1]} /></FadeIn>
      <FadeIn delay={0.1}>
        <div style={{ borderRadius: 16, padding: "36px", border: "1px solid rgba(34,211,238,0.18)", background: "rgba(34,211,238,0.04)", textAlign: "center" }}>
          <p style={{ color: "#64748b", marginBottom: 28, fontSize: 14 }}>{t.contactSub}</p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 16 }}>
            {[
              { icon: "📧", label: t.contactLabels[0], value: "jerrystyle0614@gmail.com", href: "mailto:jerrystyle0614@gmail.com" },
              { icon: "📱", label: t.contactLabels[1], value: "0911-684-106", href: "tel:+886911684106" },
              { icon: "📍", label: t.contactLabels[2], value: "台北 Taipei, Taiwan", href: null },
            ].map(c => (
              <div key={c.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, padding: "20px 28px", borderRadius: 14, border: "1px solid rgba(34,211,238,0.18)", background: "rgba(34,211,238,0.04)", flex: "1 1 160px", transition: "border-color 0.25s" }}
                onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(34,211,238,0.55)"}
                onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(34,211,238,0.18)"}>
                <span style={{ fontSize: 24 }}>{c.icon}</span>
                <p style={{ color: "#22d3ee", fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", margin: 0 }}>{c.label}</p>
                {c.href
                  ? <a href={c.href} style={{ color: "#e2e8f0", fontSize: 13, textDecoration: "none" }}
                      onMouseEnter={e => e.target.style.color = "#22d3ee"}
                      onMouseLeave={e => e.target.style.color = "#e2e8f0"}>{c.value}</a>
                  : <p style={{ color: "#e2e8f0", fontSize: 13, margin: 0 }}>{c.value}</p>}
              </div>
            ))}
          </div>
        </div>
      </FadeIn>
    </Section>
  );
}

// ── FOOTER ────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ borderTop: "1px solid rgba(34,211,238,0.1)", padding: "28px 0", textAlign: "center" }}>
      <p style={{ color: "#334155", fontSize: 12, margin: 0 }}>© 2026 湯佳凱 Jerry Tang · Built with React + Tailwind CSS</p>
    </footer>
  );
}

// ── APP ───────────────────────────────────────────────
export default function App() {
  const [lang, setLang] = useState("zh");
  return (
    <div style={{ background: "#06060f", minHeight: "100vh", fontFamily: "'Inter','Noto Sans TC',sans-serif", color: "#f1f5f9" }}>
      <Nav lang={lang} setLang={setLang} />
      <HeroSection lang={lang} />
      <SummarySection lang={lang} />
      <SkillsSection lang={lang} />
      <TimelineSection lang={lang} />
      <AchievementsSection lang={lang} />
      <EducationSection lang={lang} />
      <AboutSection lang={lang} />
      <ContactSection lang={lang} />
      <Footer />
    </div>
  );
}