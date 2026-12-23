/* ==========================================================================
   A. DATA STORE & DYNAMIC DURATION CALCULATOR
   ========================================================================== */
const EXP_START_DATE = new Date(2025, 10, 27); // 27 Nov 2025 (month is 0-indexed)

function calcDuration(startDate, endDate = null) {
  const end = endDate || new Date();
  let years = end.getFullYear() - startDate.getFullYear();
  let months = end.getMonth() - startDate.getMonth();
  let days = end.getDate() - startDate.getDate();

  if (days < 0) months -= 1;
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  if (years < 0) return "Upcoming";

  const parts = [];
  if (years > 0) parts.push(`${years} ${years === 1 ? "yr" : "yrs"}`);
  if (months > 0 || parts.length === 0) parts.push(`${months} ${months === 1 ? "mo" : "mos"}`);
  return parts.join(" ");
}

function getExperienceSummary() {
  const now = new Date();
  if (now < EXP_START_DATE) return "Starting 27 Nov 2025";
  return calcDuration(EXP_START_DATE, null);
}

const PROFILE = {
  name: "Saurav Kumar Bakuli",
  role: "AI Automation Engineer",
  about:
    "AI Automation Engineer at TCS with a B.Tech in Computer Science and Engineering, building on a strong foundation in Machine Learning and Data Science. Focused on designing and shipping autonomous AI agents, multi-step deep agents, ReAct agents, A2A (Agent-to-Agent) orchestration, and custom MCPs (Model Context Protocol) integrated with enterprise platforms including ServiceNow and Splunk. Experienced in building observable LLM workflows using LangChain, LiteLLM, and Langfuse, alongside end-to-end applications and APIs using React and FastAPI. Quick learner, adaptable, and detail-oriented.",
  education: "B.Tech in Computer Science & Engineering",
  email: "saurav.bakuli777@gmail.com",
  github: "https://github.com/saurav6422",
  linkedin: "https://www.linkedin.com/in/sauravbakuli/",
  cv: "./assets/cv.pdf"
};

/* Vertical LinkedIn-style Journey entries */
const TIMELINE = [
  {
    dateRange: "Nov 2025 – Present",
    start: new Date(2025, 10, 27),
    end: null,
    live: true,
    title: "AI Automation Engineer",
    org: "Tata Consultancy Services (TCS), Kolkata",
    accent: "sage",
    desc: "Designing autonomous AI agents, deep agent workflows, ReAct agents, A2A orchestration, and custom MCP servers integrated with ServiceNow and Splunk."
  },
  {
    dateRange: "Jun 2024 – Jul 2024",
    start: new Date(2024, 5, 1),
    end: new Date(2024, 6, 31),
    live: false,
    title: "ML Engineer Intern",
    org: "Eastern Coalfields Limited, India",
    accent: "ochre",
    desc: "Built Chat With Data using Python, BERT Transformer, and Streamlit for natural language querying across CSV, Excel, JSON, and Parquet files."
  },
  {
    dateRange: "Aug 2021 – Jun 2025",
    start: new Date(2021, 7, 1),
    end: new Date(2025, 5, 30),
    live: false,
    title: "B.Tech in Computer Science & Engineering",
    org: "Heritage Institute of Technology, Kolkata",
    accent: "slate",
    desc: "Graduated with CGPA 8.52. Built a strong foundation in Machine Learning, Data Science, Deep Learning, and full-stack software engineering."
  }
];

const CERTIFICATES = [
  { name: "Deep Learning", issuer: "IIT Ropar", accent: "sage" },
  { name: "C Programming & Assembly", issuer: "IIT Madras", accent: "slate" },
  { name: "Data Science Math Skill", issuer: "Duke University", accent: "ochre" },
  { name: "Supervised Machine Learning", issuer: "Stanford", accent: "terra" },
  { name: "Data Science", issuer: "Internshala", accent: "plum" }
];

const SKILL_CATEGORIES = [
  {
    name: "Agentic AI & LLMs",
    accent: "sage",
    items: [
      { name: "Deep Agent" },
      { name: "ReAct Agent" },
      { name: "A2A" },
      { name: "MCP" },
      { name: "LangChain" },
      { name: "Langfuse" },
      { name: "LiteLLM" }
    ]
  },
  {
    name: "Programming & Frameworks",
    accent: "slate",
    items: [
      { name: "Python" },
      { name: "React" },
      { name: "FastAPI" },
      { name: "Java" },
      { name: "C++" },
      { name: "C" },
      { name: "Prolog" },
      { name: "Flask" },
      { name: "Streamlit" }
    ]
  },
  {
    name: "Data Science & Analytics",
    accent: "terra",
    items: [
      { name: "Machine Learning" },
      { name: "SQL" },
      { name: "R" },
      { name: "Tableau" },
      { name: "PowerBI" }
    ]
  },
  {
    name: "Platforms & Tools",
    accent: "ochre",
    items: [
      { name: "ServiceNow" },
      { name: "Splunk" },
      { name: "AWS" },
      { name: "Git" }
    ]
  }
];

const PROJECTS = [
  {
    slug: "chat-with-data",
    title: "Chat with data",
    asset: "./assets/project-1.svg",
    repo: "https://github.com/saurav6422/Chat-with-data",
    accent: "slate",
    icon: "💬",
    tags: ["Streamlit", "Pandas", "Chatbot", "CSV/Excel/JSON/Parquet"],
    skills: ["Python", "Streamlit", "Pandas", "Chatbot"],
    cats: ["Programming & Frameworks", "Data Science & Analytics"],
    desc: "A web application that performs various data operations using Streamlit and Pandas. The application provides a chatbot interface for interacting with datasets. Users can upload their data files (CSV, Excel, JSON, Parquet) and interact with the data using natural language queries."
  },
  {
    slug: "insulyser-drds",
    title: "Diabetic Retinopathy Detection System",
    asset: "./assets/project-2.svg",
    repo: "https://github.com/abir-011/Insulyser-DRDS",
    accent: "terra",
    icon: "🔬",
    tags: ["CNN", "LLM", "Retinal Scans", "Clinical Metrics"],
    skills: ["Python", "Flask", "Machine Learning", "CNN", "LLM"],
    cats: ["Programming & Frameworks", "Data Science & Analytics"],
    desc: "A web application for detecting diabetic retinopathy stages from retinal images. Users can upload scans, and combining our CNN model with LLM assesses severity and gives a final diagnosis, factoring in HbA1c, blood pressure, duration, serum creatinine, and lipid profile."
  },
  {
    slug: "human-detection",
    title: "Robust-Human-Detection",
    asset: "./assets/project-3.svg",
    repo: "https://github.com/PiyushNShukla/Robust-Human-Detection-SIH1419-",
    accent: "ochre",
    icon: "🎯",
    tags: ["YOLOv8", "Target Lock", "Action Recognition", "Anomaly Alarm"],
    skills: ["Python", "Flask", "Machine Learning", "YOLOv8", "OpenCV"],
    cats: ["Programming & Frameworks", "Data Science & Analytics"],
    desc: "This project detects human and locks it as a target. Also a visual alarm is generated upon anomaly detection. The YOLOv8 model is trained on a custom dataset for multi class prediction of different human actions such as: Walking, Running, Standing, Sitting, Crawling."
  }
];

/* Hierarchical Virtual File System for Upgraded PC & Mobile File Explorers */
function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  return `${(bytes / 1024).toFixed(1)} KB`;
}

function downloadNoteWithMeta(note) {
  const payload = {
    filename: note.name,
    content: note.content,
    metadata: note.metadata
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = note.name.replace(/\.txt$/i, "") + ".json";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function getVirtualFS(sessionNotes = []) {
  const expText = getExperienceSummary();
  const baseChildren = [
      {
        name: "about.txt",
        type: "file",
        category: "docs",
        size: "1.2 KB",
        icon: "📄",
        content: `${PROFILE.name}\nRole: ${PROFILE.role}\nEducation: ${PROFILE.education}\nExperience: ${expText}\n\n${PROFILE.about}`
      },
      {
        name: "experience.txt",
        type: "file",
        category: "docs",
        size: "1.8 KB",
        icon: "💼",
        content: TIMELINE.map(t => `${t.dateRange} (${calcDuration(t.start, t.end)})\n${t.title} — ${t.org}\n${t.desc}`).join("\n\n")
      },
      {
        name: "skills.txt",
        type: "file",
        category: "docs",
        size: "0.9 KB",
        icon: "⚡",
        content: SKILL_CATEGORIES.map(c => `[${c.name}]\n` + c.items.map(i => `- ${i.name}`).join("\n")).join("\n\n")
      },
      {
        name: "contact.txt",
        type: "file",
        category: "docs",
        size: "0.4 KB",
        icon: "📬",
        content: `Email: ${PROFILE.email}\nGitHub: ${PROFILE.github}\nLinkedIn: ${PROFILE.linkedin}`
      },
      {
        name: "cv.pdf",
        type: "pdf",
        category: "pdf",
        size: "148 KB",
        icon: "📕",
        isPdf: true
      },
      {
        name: "projects",
        type: "folder",
        category: "projects",
        icon: "📂",
        size: `${PROJECTS.length} items`,
        children: PROJECTS.map(p => ({
          name: `${p.slug}.md`,
          type: "file",
          category: "projects",
          size: "0.7 KB",
          icon: p.icon,
          content: `# ${p.title}\n\nRepo: ${p.repo}\nTags: ${p.tags.join(", ")}\n\n${p.desc}`
        }))
      },
      {
        name: "certificates",
        type: "folder",
        category: "docs",
        icon: "🏅",
        size: `${CERTIFICATES.length} items`,
        children: [
          {
            name: "certificates.txt",
            type: "file",
            category: "docs",
            size: "0.6 KB",
            icon: "📜",
            content: CERTIFICATES.map(c => `• ${c.name} — ${c.issuer}`).join("\n")
          }
        ]
      }
    ];
  baseChildren.forEach(item => {
    if (item.type !== "folder") item.readOnly = true;
    else if (item.children) item.children.forEach(ch => { ch.readOnly = true; });
  });
  return {
    name: "Portfolio",
    path: "C:\\Saurav\\Portfolio",
    type: "folder",
    icon: "📁",
    children: [...baseChildren, ...sessionNotes]
  };
}

function getFlatFiles(node = getVirtualFS()) {
  const out = [];
  (node.children || []).forEach(ch => {
    if (ch.type === "folder") out.push(...getFlatFiles(ch));
    else out.push(ch);
  });
  return out;
}

const SPINNER = ["⠋","⠙","⠹","⠸","⠼","⠴","⠦","⠧","⠇","⠏"];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TAG_COLORS = ["c-sage", "c-slate", "c-ochre", "c-terra", "c-plum"];
const htmlEl = document.documentElement;
let toastTimer;

function showToast(text) {
  const el = document.getElementById("toast");
  document.getElementById("toastText").textContent = text;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
}

function copyEmail() {
  const ta = document.createElement("textarea");
  ta.value = PROFILE.email;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); } catch (e) {}
  document.body.removeChild(ta);
  showToast("Copied " + PROFILE.email);
}

function openCVModal() { document.getElementById("cvBackdrop").classList.add("open"); }
function closeCVModal() { document.getElementById("cvBackdrop").classList.remove("open"); }
document.getElementById("cvBackdrop").addEventListener("click", e => { if (e.target.id === "cvBackdrop") closeCVModal(); });

function openMailModal() {
  const el = document.getElementById("mailBackdrop");
  if (el) el.classList.add("open");
}
function closeMailModal() {
  const el = document.getElementById("mailBackdrop");
  if (el) el.classList.remove("open");
}
const mailBackdropEl = document.getElementById("mailBackdrop");
if (mailBackdropEl) {
  mailBackdropEl.addEventListener("click", e => { if (e.target.id === "mailBackdrop") closeMailModal(); });
}

/* Main Portfolio Light/Dark Mode */
function renderPortfolioModeIcon() {
  const dark = htmlEl.dataset.mode === "dark";
  document.getElementById("modeText").textContent = dark ? "Dark" : "Light";
  document.getElementById("modeIcon").innerHTML = dark
    ? '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'
    : '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/>';
}
function togglePortfolioMode() {
  const next = htmlEl.dataset.mode === "dark" ? "light" : "dark";
  htmlEl.dataset.mode = next;
  localStorage.setItem("skb_portfolio_mode", next);
  renderPortfolioModeIcon();
  showToast(`Portfolio mode: ${next}`);
}
document.getElementById("modeToggleBtn").addEventListener("click", togglePortfolioMode);
const savedMode = localStorage.getItem("skb_portfolio_mode");
if (savedMode === "light" || savedMode === "dark") htmlEl.dataset.mode = savedMode;
renderPortfolioModeIcon();

/* Dynamic Aspect-Ratio OS Launch Button */
function isDesktopSiteRequested() {
  return window.innerWidth >= 820;
}
function isLandscape() {
  return window.innerWidth / Math.max(window.innerHeight, 1) >= 1 || isDesktopSiteRequested();
}
function updateOsLaunchBtn() {
  const land = isLandscape();
  document.getElementById("osLaunchIcon").innerHTML = land
    ? '<rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>'
    : '<rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>';
  document.getElementById("osLaunchLabel").textContent = land ? "Use my PC" : "Use my Phone";
}
window.addEventListener("resize", updateOsLaunchBtn);
updateOsLaunchBtn();
document.getElementById("osLaunchBtn").addEventListener("click", () => {
  openRetroOS(isLandscape() ? "pc" : "mobile");
});

/* Initial Agentic Boot Loading Overlay */
(async function runBoot() {
  const spEl = document.getElementById("bootSpinner");
  let i = 0;
  const iv = setInterval(() => { spEl.textContent = SPINNER[i++ % SPINNER.length]; }, 70);
  for (let s = 0; s < 4; s++) {
    const el = document.getElementById("bstep-" + s);
    el.classList.add("active");
    el.firstElementChild.textContent = "◌";
    await sleep(s === 3 ? 160 : 200);
    el.classList.remove("active");
    el.classList.add("finished");
    el.firstElementChild.textContent = "✓";
  }
  clearInterval(iv);
  document.getElementById("bootOverlay").classList.add("done");
})();

/* ==========================================================================
   B. MAIN PORTFOLIO: INTERACTIVE NEURAL/TOKEN CANVAS
   ========================================================================== */
const pointer = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.5 };
window.addEventListener("pointermove", e => { pointer.x = e.clientX; pointer.y = e.clientY; });

const aiCanvas = document.getElementById("aiAmbientCanvas");
const aiCtx = aiCanvas.getContext("2d");
const TOKENS = ["deep_agent()", "mcp.call()", "a2a.sync()", "langchain", "langfuse", "litellm", "fastapi", "react", "yolov8", "splunk"];
const aiNodes = Array.from({ length: 24 }, () => ({
  x: Math.random() * 1400, y: Math.random() * 900,
  vx: (Math.random() - 0.5) * 0.28, vy: (Math.random() - 0.5) * 0.28,
  ci: Math.floor(Math.random() * 5)
}));
const aiTokens = TOKENS.map((t, i) => ({
  text: t, x: Math.random() * 1400, y: Math.random() * 900,
  vx: (Math.random() - 0.5) * 0.16, vy: -0.14 - Math.random() * 0.14, ci: i % 5
}));

function fitCanvas(c) {
  const r = c.getBoundingClientRect();
  if (r.width === 0 || r.height === 0) return null;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  if (c.width !== Math.round(r.width * dpr) || c.height !== Math.round(r.height * dpr)) {
    c.width = Math.round(r.width * dpr);
    c.height = Math.round(r.height * dpr);
  }
  const ctx = c.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { w: r.width, h: r.height };
}

function getPaletteForMode(mode) {
  return mode === "dark"
    ? ["#3db07e", "#d9a44a", "#c97a63", "#6e8599", "#8e7699"]
    : ["#1f7a53", "#b07d2b", "#c97a63", "#6e8599", "#8e7699"];
}

function drawMainCanvas() {
  if (!document.getElementById("retroOverlay").classList.contains("open")) {
    const s = fitCanvas(aiCanvas);
    if (s) {
      const mode = htmlEl.dataset.mode;
      const dark = mode === "dark";
      const pal = getPaletteForMode(mode);
      aiCtx.clearRect(0, 0, s.w, s.h);
      aiNodes.forEach(n => {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > s.w) n.vx *= -1;
        if (n.y < 0 || n.y > s.h) n.vy *= -1;
        aiCtx.beginPath();
        aiCtx.arc(n.x, n.y, 2.2, 0, Math.PI * 2);
        aiCtx.fillStyle = pal[n.ci];
        aiCtx.globalAlpha = dark ? 0.36 : 0.28;
        aiCtx.fill();
      });
      for (let i = 0; i < aiNodes.length; i++) {
        for (let j = i + 1; j < aiNodes.length; j++) {
          if (Math.hypot(aiNodes[i].x - aiNodes[j].x, aiNodes[i].y - aiNodes[j].y) < 140) {
            aiCtx.beginPath();
            aiCtx.moveTo(aiNodes[i].x, aiNodes[i].y);
            aiCtx.lineTo(aiNodes[j].x, aiNodes[j].y);
            aiCtx.strokeStyle = pal[aiNodes[i].ci];
            aiCtx.globalAlpha = dark ? 0.14 : 0.12;
            aiCtx.stroke();
          }
        }
        if (Math.hypot(aiNodes[i].x - pointer.x, aiNodes[i].y - pointer.y) < 185) {
          aiCtx.beginPath();
          aiCtx.moveTo(aiNodes[i].x, aiNodes[i].y);
          aiCtx.lineTo(pointer.x, pointer.y);
          aiCtx.strokeStyle = pal[0];
          aiCtx.globalAlpha = dark ? 0.28 : 0.22;
          aiCtx.stroke();
        }
      }
      aiCtx.font = '500 11.5px "JetBrains Mono", monospace';
      aiTokens.forEach(tk => {
        tk.x += tk.vx; tk.y += tk.vy;
        if (tk.y < -20) { tk.y = s.h + 20; tk.x = Math.random() * s.w; }
        aiCtx.fillStyle = pal[tk.ci];
        aiCtx.globalAlpha = dark ? 0.22 : 0.16;
        aiCtx.fillText(tk.text, tk.x, tk.y);
      });
      aiCtx.globalAlpha = 1;
    }
  }
  requestAnimationFrame(drawMainCanvas);
}
requestAnimationFrame(drawMainCanvas);

/* ==========================================================================
   C. VERTICAL TIMELINE, SKILLS GRID (DEFAULT: AGENTIC AI & LLMS),
      CERTIFICATES & ACCORDION DECK
   ========================================================================== */
function renderTimeline() {
  const host = document.getElementById("experienceTimeline");
  host.innerHTML = TIMELINE.map((item, idx) => {
    const dur = calcDuration(item.start, item.end);
    return `
      <div class="v-timeline-item build-item" style="--stagger:${idx};">
        <span class="v-timeline-dot ${item.live ? "live" : ""}" style="background:var(--${item.accent});--stagger:${idx};"></span>
        <div class="v-timeline-body">
          <div class="v-timeline-top">
            <div class="v-timeline-title">${item.title}</div>
            <div class="v-timeline-meta">
              <span>${item.dateRange}</span>
              <span class="v-timeline-dur c-${item.accent}">${dur}</span>
            </div>
          </div>
          <div class="v-timeline-org">${item.org}</div>
          <div class="v-timeline-desc">${item.desc}</div>
        </div>
      </div>`;
  }).join("");
}
renderTimeline();

document.getElementById("certsGrid").innerHTML = CERTIFICATES.map((c, idx) => `
  <div class="cert-pill-card build-item" style="--stagger:${idx};">
    <span class="cert-name">${c.name}</span>
    <span class="cert-issuer" style="color:var(--${c.accent});">${c.issuer}</span>
  </div>
`).join("");

let activeSkillCat = "Agentic AI & LLMs";

function renderSkills(animateTiles = false) {
  const tabs = [{ name: "All", accent: "all" }, ...SKILL_CATEGORIES.map(c => ({ name: c.name, accent: c.accent }))];
  document.getElementById("skillTabs").innerHTML = tabs.map(t =>
    `<button class="filter-pill ${activeSkillCat === t.name ? "active" : ""}" data-accent="${t.accent}" data-scat="${t.name}" type="button">${t.name}</button>`
  ).join("");
  const list = [];
  SKILL_CATEGORIES.forEach(c => {
    if (activeSkillCat !== "All" && c.name !== activeSkillCat) return;
    c.items.forEach(i => list.push({ ...i, cat: c.name, accent: c.accent }));
  });
  document.getElementById("skillsGrid").innerHTML = list.map((s, idx) => `
    <button class="skill-tile ${animateTiles ? "tile-enter" : "build-item"}" style="--stagger:${idx};" type="button" data-skill="${s.name}" data-cat="${s.cat}">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;">
        <strong style="font-size:0.95rem;">${s.name}</strong>
        <span style="width:8px;height:8px;border-radius:50%;background:var(--${s.accent});flex-shrink:0;"></span>
      </div>
      <span style="font-size:0.72rem;color:var(--ink-soft);font-family:var(--font-mono);">${s.cat}</span>
    </button>`).join("");

  document.querySelectorAll("[data-scat]").forEach(b => {
    b.onclick = () => {
      activeSkillCat = b.dataset.scat;
      renderSkills(true);
    };
  });
  document.querySelectorAll("#skillsGrid .skill-tile").forEach(tile => tile.onclick = () => {
    const already = tile.classList.contains("active-skill");
    document.querySelectorAll("#skillsGrid .skill-tile").forEach(t => t.classList.remove("active-skill"));
    if (already) {
      document.querySelectorAll(".acc-panel").forEach(panel => panel.classList.remove("skill-match"));
      document.getElementById("skillMatchNote").textContent = "Click a skill to highlight matching projects";
      return;
    }
    tile.classList.add("active-skill");
    const targetSkill = tile.dataset.skill.toLowerCase();
    const matched = PROJECTS.filter(p =>
      (p.skills || []).some(sk => sk.toLowerCase() === targetSkill)
    );
    const matchSlugs = new Set(matched.map(m => m.slug));
    document.querySelectorAll(".acc-panel").forEach(panel => {
      panel.classList.toggle("skill-match", matchSlugs.has(panel.dataset.slug));
    });
    document.getElementById("skillMatchNote").textContent = matched.length
      ? `${tile.dataset.skill} → ${matched.map(m => m.title).join(", ")}`
      : `No deployed projects use ${tile.dataset.skill} yet`;
  });
}
renderSkills(false);

function projectArtwork(slug) {
  if (slug === "chat-with-data") {
    return `<svg viewBox="0 0 260 150" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="260" height="150" fill="#111814"/>
      <rect x="18" y="20" width="102" height="110" rx="10" fill="rgba(61,176,126,0.12)" stroke="#3db07e" stroke-width="1.5"/>
      <line x1="18" y1="46" x2="120" y2="46" stroke="rgba(61,176,126,0.45)"/>
      <line x1="18" y1="74" x2="120" y2="74" stroke="rgba(255,255,255,0.12)"/>
      <line x1="18" y1="102" x2="120" y2="102" stroke="rgba(255,255,255,0.12)"/>
      <rect x="30" y="30" width="52" height="6" rx="3" fill="#d9a44a"/>
      <rect x="30" y="57" width="76" height="6" rx="3" fill="rgba(223,245,232,0.5)"/>
      <rect x="30" y="85" width="60" height="6" rx="3" fill="rgba(223,245,232,0.35)"/>
      <path d="M120 75 C140 75, 140 50, 156 50" stroke="#3db07e" stroke-width="1.8" stroke-dasharray="4 3" fill="none"/>
      <rect x="156" y="28" width="88" height="44" rx="11" fill="#1a241e" stroke="#3db07e" stroke-width="1.4"/>
      <rect x="169" y="43" width="58" height="6" rx="3" fill="#d9a44a"/>
      <rect x="169" y="55" width="40" height="5" rx="2.5" fill="rgba(223,245,232,0.45)"/>
      <rect x="166" y="86" width="78" height="36" rx="11" fill="#1a241e" stroke="#68829e" stroke-width="1.3"/>
      <rect x="179" y="101" width="52" height="6" rx="3" fill="#3db07e"/>
    </svg>`;
  }
  if (slug === "insulyser-drds") {
    return `<svg viewBox="0 0 260 150" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="260" height="150" fill="#111814"/>
      <circle cx="74" cy="75" r="42" fill="rgba(217,112,87,0.12)" stroke="#d97057" stroke-width="1.6"/>
      <circle cx="74" cy="75" r="24" fill="none" stroke="#d9a44a" stroke-width="1.2" stroke-dasharray="4 3"/>
      <circle cx="74" cy="75" r="8" fill="#d97057"/>
      <line x1="116" y1="75" x2="152" y2="48" stroke="rgba(61,176,126,0.6)" stroke-width="1.4"/>
      <line x1="116" y1="75" x2="152" y2="75" stroke="rgba(61,176,126,0.6)" stroke-width="1.4"/>
      <line x1="116" y1="75" x2="152" y2="102" stroke="rgba(61,176,126,0.6)" stroke-width="1.4"/>
      <circle cx="152" cy="48" r="5" fill="#3db07e"/>
      <circle cx="152" cy="75" r="5" fill="#d9a44a"/>
      <circle cx="152" cy="102" r="5" fill="#d97057"/>
      <rect x="168" y="52" width="76" height="46" rx="11" fill="#1a241e" stroke="#d9a44a" stroke-width="1.4"/>
      <text x="206" y="79" text-anchor="middle" fill="#d9a44a" font-family="JetBrains Mono,monospace" font-size="10.5" font-weight="700">CNN+LLM</text>
    </svg>`;
  }
  return `<svg viewBox="0 0 260 150" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="260" height="150" fill="#111814"/>
    <path d="M82 32 H104 M82 32 V54 M178 32 H156 M178 32 V54 M82 118 H104 M82 118 V96 M178 118 H156 M178 118 V96" stroke="#d9a44a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <rect x="92" y="42" width="76" height="66" rx="6" fill="rgba(61,176,126,0.08)" stroke="rgba(61,176,126,0.35)" stroke-dasharray="3 3"/>
    <circle cx="130" cy="58" r="10" stroke="#3db07e" stroke-width="1.8" fill="rgba(61,176,126,0.2)"/>
    <path d="M112 104 L122 74 H138 L148 104" stroke="#d9a44a" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <text x="130" y="21" text-anchor="middle" fill="#d9a44a" font-family="JetBrains Mono,monospace" font-size="9" font-weight="700">YOLOv8 • LOCK</text>
  </svg>`;
}

let hoverDebounceTimer = null;
function expandPanel(slug) {
  document.querySelectorAll(".acc-panel").forEach(p => p.classList.toggle("expanded", p.dataset.slug === slug));
}
function scheduleExpandPanel(slug) {
  clearTimeout(hoverDebounceTimer);
  hoverDebounceTimer = setTimeout(() => expandPanel(slug), 45);
}

document.getElementById("projectsDeck").innerHTML = PROJECTS.map((p, idx) => `
  <article class="acc-panel build-item ${idx === 0 ? "expanded" : ""}" style="--stagger:${idx};" data-slug="${p.slug}"
    onmouseenter="scheduleExpandPanel('${p.slug}')"
    onmouseleave="clearTimeout(hoverDebounceTimer)"
    onclick="clearTimeout(hoverDebounceTimer);expandPanel('${p.slug}')">
    <div class="acc-head">
      <span style="font-family:var(--font-mono);font-size:0.7rem;color:var(--${p.accent});font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${p.icon} ${p.slug}</span>
      <span class="tag c-${p.accent}">${p.tags[0]}</span>
    </div>
    <div class="acc-content-wrap">
      <div class="acc-collapsed-rail">
        <span style="font-size:2rem;">${p.icon}</span>
        <div style="font-family:var(--font-display);font-weight:700;font-size:0.88rem;line-height:1.25;">${p.title}</div>
      </div>
      <div class="acc-expanded-body">
        <div style="display:flex;flex-direction:column;gap:0.55rem;min-width:0;min-height:0;">
          <h3 style="font-family:var(--font-display);font-size:1.18rem;line-height:1.2;">${p.title}</h3>
          <p class="acc-desc">${p.desc}</p>
          <div style="display:flex;flex-wrap:wrap;gap:0.35rem;">
            ${p.tags.map((t, ti) => `<span class="tag ${TAG_COLORS[(idx + ti) % TAG_COLORS.length]}">${t}</span>`).join("")}
          </div>
          <div style="margin-top:auto;">
            <a class="btn-secondary" style="padding:0.44rem 0.92rem;font-size:0.78rem;" href="${p.repo}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">View on GitHub ↗</a>
          </div>
        </div>
        <div class="media-frame acc-media">
          <img src="${p.asset}" alt="${p.title}" onerror="this.remove()" />
          <div class="media-fallback">${projectArtwork(p.slug)}</div>
        </div>
      </div>
    </div>
  </article>`).join("");

document.querySelectorAll(".spotlight").forEach(el => {
  el.addEventListener("mousemove", e => {
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  });
});

/* Scroll build-in observer */
const revObs = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      en.target.classList.add("in");
      revObs.unobserve(en.target);
    }
  });
}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
document.querySelectorAll(".reveal").forEach(el => revObs.observe(el));

/* ==========================================================================
   D. SHARED RETRO OS HELPERS (CLOCK, BROWSER, SMOOTH AGENT, CALC,
      REFERENCE VAPORWAVE/SYNTHWAVE SUNSET BACKGROUND - SLOW & SMOOTH)
   ========================================================================== */
function getClockIST() {
  try {
    return new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: true }).format(new Date()) + " IST";
  } catch (e) { return "IST"; }
}

async function renderBrowserVisit(el) {
  el.innerHTML = `<div style="font-family:var(--font-vt);font-size:1.2rem;color:var(--os-accent);">> Visiting portfolio context...</div>`;
  await sleep(200);
  el.innerHTML += `<div style="font-family:var(--font-vt);font-size:1.15rem;color:var(--os-ochre);">✓ Loaded agents, skills &amp; repositories</div>`;
  await sleep(200);
  el.innerHTML = `
    <div style="display:flex;flex-direction:column;gap:0.7rem;">
      <div style="padding:0.85rem;border-radius:14px;background:var(--os-browser-card);border:1px solid var(--os-accent);">
        <div style="font-size:0.68rem;font-family:var(--font-mono);color:var(--os-accent);">${PROFILE.role}</div>
        <h3 style="font-family:var(--font-display);font-size:1.2rem;color:var(--os-browser-ink);">${PROFILE.name}</h3>
        <p style="font-size:0.78rem;color:var(--os-browser-muted);margin-top:0.2rem;">Autonomous AI agents, deep agents, MCPs, A2A workflows, Machine Learning &amp; Data Science.</p>
        <button class="btn-primary" style="margin-top:0.55rem;padding:0.42rem 0.85rem;font-size:0.74rem;" type="button" data-return-portfolio>Return to Portfolio ↗</button>
      </div>
      <div style="padding:0.8rem;border-radius:14px;background:var(--os-browser-card);border:1px solid var(--os-bevel-mid);font-size:0.76rem;color:var(--os-browser-ink);">
        <strong style="color:var(--os-terra);">Projects</strong>
        ${PROJECTS.map(p => `<div style="margin-top:0.4rem;"><strong>${p.title}</strong> - <span style="color:var(--os-browser-muted);">${p.desc}</span></div>`).join("")}
      </div>
    </div>`;
  const btn = el.querySelector("[data-return-portfolio]");
  if (btn) btn.addEventListener("click", closeRetroOS);
}

function getAgentResponse(raw, ctx) {
  const q = raw.trim().toLowerCase();
  const files = getFlatFiles();
  if (!q) return { trace: "EmptyInput", detail: "No command entered", text: "Please enter a command. Type 'help' to see available commands.", isError: true };
  if (q === "clear" || q === "clean") return { clear: true };
  if (q === "help") return { trace: "Commands", detail: "help | whoami | about | exp | projects | skills | certs | contact | theme | ls | clear", text: "Try any command above or ask about a project." };
  if (q === "whoami" || q === "about" || q === "bio") {
    return { trace: "Read(about.txt)", detail: PROFILE.name, text: `${PROFILE.name} | ${PROFILE.role}\n\n${PROFILE.about}` };
  }
  if (q === "theme") {
    const next = ctx.toggleTheme();
    return { trace: "Theme(isolated)", detail: `instance data-os-mode="${next}"`, text: `Switched this OS instance to ${next} mode (host & portfolio unchanged).` };
  }
  if (q === "ls") return { trace: "List(Files)", detail: files.map(f => f.name).join("  "), text: files.map(f => f.name).join("\n") };
  if (q === "exp" || q === "experience" || q.includes("experience")) return { trace: "Read(experience.txt)", detail: getExperienceSummary(), text: `${PROFILE.role}\nDuration: ${getExperienceSummary()}\nFocus: Deep Agents, MCPs, A2A, LangChain, ServiceNow & Splunk` };
  if (q === "projects" || q === "project" || q.includes("proj")) return { trace: "Glob(projects/*)", detail: PROJECTS.map(p => p.title).join("\n"), text: PROJECTS.map(p => `• ${p.title}: ${p.desc}`).join("\n\n") };
  if (q === "skills" || q === "skill" || q.includes("skill")) return { trace: "Read(skills.txt)", detail: "Capabilities matrix", text: SKILL_CATEGORIES.map(c => `${c.name}: ${c.items.map(i => i.name).join(", ")}`).join("\n") };
  if (q === "certs" || q === "cert" || q === "certificates" || q.includes("cert")) return { trace: "Read(certificates.txt)", detail: `${CERTIFICATES.length} credentials`, text: CERTIFICATES.map(c => `• ${c.name} — ${c.issuer}`).join("\n") };
  if (q === "contact" || q === "email") return { trace: "Read(contact.txt)", detail: PROFILE.email, text: `Email: ${PROFILE.email}\nGitHub: ${PROFILE.github}\nLinkedIn: ${PROFILE.linkedin}` };
  return {
    trace: "Error(UnknownCommand)",
    detail: raw.trim(),
    text: `Command not recognized: "${raw.trim()}"\nType "help" to see valid commands (whoami, exp, projects, skills, certs, contact, theme, ls, clear).`,
    isError: true
  };
}

/* Smooth requestAnimationFrame typewriter streaming with blinking cursor */
async function streamAgentReply(logEl, raw, ctx) {
  const r = getAgentResponse(raw, ctx);
  if (r.clear) { logEl.innerHTML = ""; return; }
  const wrap = document.createElement("div");
  wrap.innerHTML = `<div style="color:var(--os-accent);">> ${raw.replace(/</g, "&lt;")}</div>`;
  logEl.appendChild(wrap);
  const th = document.createElement("div");
  th.style.color = "var(--os-ochre)";
  wrap.appendChild(th);
  let s = 0;
  const iv = setInterval(() => { th.textContent = `${SPINNER[s++ % SPINNER.length]} Thinking...`; }, 65);
  await sleep(180);
  clearInterval(iv);
  th.remove();
  const det = document.createElement("details");
  det.className = "term-trace";
  det.innerHTML = `<summary style="${r.isError ? "color:var(--os-terra);" : ""}">${r.isError ? "✗" : "✓"} ${r.trace}</summary><pre>${r.detail}</pre>`;
  wrap.appendChild(det);

  const out = document.createElement("div");
  out.style.cssText = "white-space:pre-wrap;margin-top:2px;";
  const textNode = document.createTextNode("");
  const cursor = document.createElement("span");
  cursor.className = "term-cursor";
  out.appendChild(textNode);
  out.appendChild(cursor);
  wrap.appendChild(out);

  const fullText = r.text;
  const charsPerMs = 0.085;
  await new Promise(resolve => {
    const start = performance.now();
    let lastIdx = 0;
    function step(now) {
      if (!logEl.isConnected) { resolve(); return; }
      const idx = Math.min(fullText.length, Math.floor((now - start) * charsPerMs));
      if (idx !== lastIdx) {
        textNode.nodeValue = fullText.slice(0, idx);
        lastIdx = idx;
        logEl.scrollTop = logEl.scrollHeight;
      }
      if (idx < fullText.length) requestAnimationFrame(step);
      else resolve();
    }
    requestAnimationFrame(step);
  });
  cursor.remove();
}

function wireCalculator(displayEl, gridEl) {
  const keys = ["7","8","9","/","4","5","6","*","1","2","3","-","0",".","+","=","C","←"];
  let expr = "";
  gridEl.innerHTML = keys.map(k =>
    `<button class="retro-btn" style="font-size:0.62rem;min-height:34px;${k === "=" ? "grid-column:span 2;background:var(--os-accent);color:#fff;" : k === "C" ? "grid-column:span 2;background:var(--os-terra);color:#fff;" : ""}" data-ck="${k}" type="button">${k}</button>`
  ).join("");
  gridEl.querySelectorAll("[data-ck]").forEach(btn => {
    btn.addEventListener("click", () => {
      const k = btn.dataset.ck;
      if (k === "C") { expr = ""; displayEl.textContent = "0"; return; }
      if (k === "←") { expr = expr.slice(0, -1); displayEl.textContent = expr || "0"; return; }
      if (k === "=") {
        try {
          const safe = expr.replace(/[^0-9+\-*/.]/g, "");
          expr = String(Function('"use strict";return (' + (safe || "0") + ')')());
          displayEl.textContent = expr;
        } catch (e) { expr = ""; displayEl.textContent = "ERR"; }
        return;
      }
      expr += k;
      displayEl.textContent = expr;
    });
  });
}

/* Slow, smooth Vaporwave/Synthwave sunset matching the reference image */
function drawSynthwaveBG(cCtx, w, h, tick, osMode, stars) {
  const dark = osMode === "dark";
  const hy = h * 0.62;
  const vx = w * 0.5;

  const sky = cCtx.createLinearGradient(0, 0, 0, hy);
  if (dark) {
    sky.addColorStop(0, "#090113");
    sky.addColorStop(0.48, "#16032a");
    sky.addColorStop(0.84, "#31065a");
    sky.addColorStop(1, "#5c0c8f");
  } else {
    sky.addColorStop(0, "#d8d1e8");
    sky.addColorStop(0.55, "#ead9ea");
    sky.addColorStop(1, "#f7c7dc");
  }
  cCtx.fillStyle = sky;
  cCtx.fillRect(0, 0, w, hy + 2);

  const mistL = cCtx.createRadialGradient(w * 0.16, hy * 0.92, 0, w * 0.16, hy * 0.92, Math.max(w, h) * 0.34);
  mistL.addColorStop(0, dark ? "rgba(128, 32, 224, 0.34)" : "rgba(168, 108, 224, 0.22)");
  mistL.addColorStop(1, "rgba(128, 32, 224, 0)");
  cCtx.fillStyle = mistL;
  cCtx.fillRect(0, 0, w, hy);

  const mistR = cCtx.createRadialGradient(w * 0.84, hy * 0.9, 0, w * 0.84, hy * 0.9, Math.max(w, h) * 0.36);
  mistR.addColorStop(0, dark ? "rgba(164, 24, 214, 0.32)" : "rgba(218, 108, 194, 0.20)");
  mistR.addColorStop(1, "rgba(164, 24, 214, 0)");
  cCtx.fillStyle = mistR;
  cCtx.fillRect(0, 0, w, hy);

  stars.forEach((st, idx) => {
    st.x += st.vx * 0.4;
    st.y += st.vy * 0.4;
    if (st.x < 0) st.x = w;
    if (st.x > w) st.x = 0;
    if (st.y < 0) st.y = hy;
    if (st.y > hy) st.y = 0;
    const twinkle = 0.25 + 0.55 * Math.abs(Math.sin(tick * 1.4 + idx));
    cCtx.fillStyle = dark ? "#f4e6ff" : "#7e57c2";
    cCtx.globalAlpha = dark ? twinkle * 0.65 : twinkle * 0.22;
    cCtx.fillRect(st.x, st.y, st.s, st.s);
  });
  cCtx.globalAlpha = 1;

  const sunR = Math.min(w * 0.26, h * 0.27);
  const sunY = hy - sunR * 0.44 + Math.sin(tick * 0.7) * 2.5;

  const halo = cCtx.createRadialGradient(vx, sunY, sunR * 0.82, vx, sunY, sunR * 1.55);
  halo.addColorStop(0, dark ? "rgba(255, 58, 184, 0.42)" : "rgba(255, 110, 180, 0.26)");
  halo.addColorStop(0.55, dark ? "rgba(168, 22, 224, 0.16)" : "rgba(196, 80, 210, 0.10)");
  halo.addColorStop(1, "rgba(168, 22, 224, 0)");
  cCtx.fillStyle = halo;
  cCtx.beginPath();
  cCtx.arc(vx, sunY, sunR * 1.55, 0, Math.PI * 2);
  cCtx.fill();

  cCtx.save();
  cCtx.beginPath();
  cCtx.arc(vx, sunY, sunR, 0, Math.PI * 2);
  cCtx.clip();

  const sunGrad = cCtx.createLinearGradient(vx, sunY - sunR, vx, sunY + sunR);
  sunGrad.addColorStop(0, "#fff42b");
  sunGrad.addColorStop(0.38, "#ffdd1a");
  sunGrad.addColorStop(0.62, "#ff7b29");
  sunGrad.addColorStop(0.84, "#ff1e9e");
  sunGrad.addColorStop(1, "#c800ff");
  cCtx.fillStyle = sunGrad;
  cCtx.fillRect(vx - sunR, sunY - sunR, sunR * 2, sunR * 2);

  const sliceDrift = (tick * 4.5) % (sunR * 0.14);
  cCtx.fillStyle = dark ? "#2a054e" : "#eed8ea";
  for (let i = 0; i < 6; i++) {
    const sy = sunY + sunR * 0.08 + i * (sunR * 0.145) + sliceDrift * 0.22;
    const sh = sunR * (0.018 + i * 0.012);
    if (sy < sunY + sunR) cCtx.fillRect(vx - sunR, sy, sunR * 2, sh);
  }
  cCtx.restore();

  const leftRidge = [
    [0.0, 0.04], [0.07, 0.09], [0.14, 0.06], [0.21, 0.21], [0.28, 0.12], [0.35, 0.07], [0.44, 0.0]
  ];
  const rightRidge = [
    [0.56, 0.0], [0.65, 0.08], [0.73, 0.18], [0.81, 0.10], [0.89, 0.14], [0.95, 0.07], [1.0, 0.03]
  ];

  function drawRidge(pts) {
    cCtx.beginPath();
    cCtx.moveTo(pts[0][0] * w, hy);
    pts.forEach(([px, py]) => cCtx.lineTo(px * w, hy - py * h * 0.72));
    cCtx.lineTo(pts[pts.length - 1][0] * w, hy);
    cCtx.closePath();
    cCtx.fillStyle = dark ? "#120322" : "#dfd3eb";
    cCtx.fill();
    cCtx.strokeStyle = dark ? "rgba(224, 64, 251, 0.72)" : "rgba(154, 48, 198, 0.52)";
    cCtx.lineWidth = 1.2;
    cCtx.stroke();

    cCtx.beginPath();
    for (let i = 1; i < pts.length - 1; i++) {
      const x = pts[i][0] * w;
      const y = hy - pts[i][1] * h * 0.72;
      cCtx.moveTo(x, y);
      cCtx.lineTo(x + (i % 2 === 0 ? -12 : 12), hy);
    }
    cCtx.strokeStyle = dark ? "rgba(196, 56, 255, 0.34)" : "rgba(154, 48, 198, 0.22)";
    cCtx.lineWidth = 0.85;
    cCtx.stroke();
  }
  drawRidge(leftRidge);
  drawRidge(rightRidge);

  const gnd = cCtx.createLinearGradient(0, hy, 0, h);
  if (dark) {
    gnd.addColorStop(0, "#240548");
    gnd.addColorStop(0.28, "#120428");
    gnd.addColorStop(1, "#070112");
  } else {
    gnd.addColorStop(0, "#e6d8f2");
    gnd.addColorStop(1, "#d4c3e8");
  }
  cCtx.fillStyle = gnd;
  cCtx.fillRect(0, hy, w, h - hy);

  cCtx.lineWidth = 1;
  cCtx.strokeStyle = dark ? "rgba(182, 84, 255, 0.42)" : "rgba(130, 56, 188, 0.28)";
  for (let i = -10; i <= 10; i++) {
    cCtx.beginPath();
    cCtx.moveTo(vx, hy);
    cCtx.lineTo(vx + i * w * 0.14, h);
    cCtx.stroke();
  }

  const rows = 12;
  for (let r = 0; r < rows; r++) {
    const prog = ((r / rows) + tick * 0.085) % 1;
    const y = hy + Math.pow(prog, 2.2) * (h - hy);
    cCtx.beginPath();
    cCtx.moveTo(0, y);
    cCtx.lineTo(w, y);
    cCtx.strokeStyle = dark ? "rgba(214, 96, 255, 0.52)" : "rgba(148, 56, 200, 0.30)";
    cCtx.globalAlpha = 0.2 + prog * 0.8;
    cCtx.stroke();
  }
  cCtx.globalAlpha = 1;

  const hGlow = cCtx.createLinearGradient(0, hy - 3, 0, hy + 5);
  hGlow.addColorStop(0, "rgba(255, 64, 210, 0)");
  hGlow.addColorStop(0.5, dark ? "#ff52e5" : "#c83ec4");
  hGlow.addColorStop(1, "rgba(255, 64, 210, 0)");
  cCtx.fillStyle = hGlow;
  cCtx.fillRect(0, hy - 3, w, 8);
}

/* ==========================================================================
   E. UPGRADED NATIVE FILE EXPLORER RENDERERS (PC & MOBILE)
   ========================================================================== */
function mountPCExplorer(bodyEl, { onOpenFile, onOpenPdf, getSessionNotes }) {
  let rootFS = getVirtualFS(getSessionNotes ? getSessionNotes() : []);
  let currentNode = rootFS;
  let history = [rootFS];
  let histIdx = 0;
  let viewMode = "grid";

  const quickAccess = [
    { label: "Portfolio", icon: "🏠", node: rootFS },
    { label: "Projects", icon: "📂", node: rootFS.children.find(c => c.name === "projects") },
    { label: "Certificates", icon: "🏅", node: rootFS.children.find(c => c.name === "certificates") }
  ].filter(q => q.node);

  bodyEl.innerHTML = `
    <div class="pc-explorer">
      <div class="exp-toolbar">
        <button class="retro-btn" data-ex="back" type="button" title="Back">←</button>
        <button class="retro-btn" data-ex="fwd" type="button" title="Forward">→</button>
        <button class="retro-btn" data-ex="up" type="button" title="Up">↑</button>
        <div class="exp-path retro-inset" data-ex="path">C:\\Saurav\\Portfolio</div>
        <button class="retro-btn" data-ex="toggleView" type="button" title="Toggle Grid/List">☰</button>
      </div>
      <div class="exp-main">
        <div class="exp-sidebar retro-inset">
          ${quickAccess.map((q, i) => `<button class="exp-side-item" data-qi="${i}" type="button"><span>${q.icon}</span><span>${q.label}</span></button>`).join("")}
        </div>
        <div class="retro-inset" style="display:flex;flex-direction:column;min-height:0;overflow:hidden;">
          <div data-ex="items" class="file-grid"></div>
        </div>
      </div>
      <div class="exp-statusbar retro-inset">
        <span data-ex="count">0 items</span>
        <span data-ex="viewLabel">Grid View</span>
      </div>
    </div>`;

  const pathEl = bodyEl.querySelector('[data-ex="path"]');
  const itemsEl = bodyEl.querySelector('[data-ex="items"]');
  const countEl = bodyEl.querySelector('[data-ex="count"]');
  const viewLabelEl = bodyEl.querySelector('[data-ex="viewLabel"]');
  const viewBtn = bodyEl.querySelector('[data-ex="toggleView"]');
  const sideBtns = bodyEl.querySelectorAll("[data-qi]");

  function navigate(node, pushHistory = true) {
    currentNode = node;
    if (pushHistory) {
      history = history.slice(0, histIdx + 1);
      history.push(node);
      histIdx = history.length - 1;
    }
    render();
  }

  function render() {
    pathEl.textContent = currentNode === rootFS ? rootFS.path : `${rootFS.path}\\${currentNode.name}`;
    const children = currentNode.children || [];
    countEl.textContent = `${children.length} ${children.length === 1 ? "item" : "items"}`;
    viewLabelEl.textContent = viewMode === "grid" ? "Grid View" : "List View";
    viewBtn.textContent = viewMode === "grid" ? "☰" : "⊞";
    itemsEl.className = viewMode === "grid" ? "file-grid" : "file-list";

    sideBtns.forEach((b, i) => b.classList.toggle("active", quickAccess[i].node === currentNode));

    if (viewMode === "grid") {
      itemsEl.innerHTML = children.map((ch, i) => `
        <button class="file-btn" data-fi="${i}" type="button">
          <span style="font-size:1.5rem;">${ch.icon}</span>
          <span>${ch.name}</span>
        </button>`).join("");
    } else {
      itemsEl.innerHTML = children.map((ch, i) => `
        <button class="file-row-btn" data-fi="${i}" type="button">
          <span class="file-row-left"><span>${ch.icon}</span><span class="file-row-name">${ch.name}</span></span>
          <span class="file-row-meta">${ch.size || ""}</span>
        </button>`).join("");
    }

    itemsEl.querySelectorAll("[data-fi]").forEach(btn => {
      btn.addEventListener("click", () => {
        const item = children[parseInt(btn.dataset.fi, 10)];
        if (item.type === "folder") navigate(item);
        else if (item.isPdf) onOpenPdf();
        else onOpenFile(item);
      });
    });
  }

  bodyEl.querySelector('[data-ex="back"]').addEventListener("click", () => { if (histIdx > 0) { histIdx--; currentNode = history[histIdx]; render(); } });
  bodyEl.querySelector('[data-ex="fwd"]').addEventListener("click", () => { if (histIdx < history.length - 1) { histIdx++; currentNode = history[histIdx]; render(); } });
  bodyEl.querySelector('[data-ex="up"]').addEventListener("click", () => { if (currentNode !== rootFS) navigate(rootFS); });
  viewBtn.addEventListener("click", () => { viewMode = viewMode === "grid" ? "list" : "grid"; render(); });
  sideBtns.forEach((b, i) => b.addEventListener("click", () => navigate(quickAccess[i].node)));

  function refresh() {
    const prevName = currentNode === rootFS ? null : currentNode.name;
    rootFS = getVirtualFS(getSessionNotes ? getSessionNotes() : []);
    quickAccess[0].node = rootFS;
    const proj = rootFS.children.find(c => c.name === "projects");
    const cert = rootFS.children.find(c => c.name === "certificates");
    if (quickAccess[1]) quickAccess[1].node = proj;
    if (quickAccess[2]) quickAccess[2].node = cert;
    if (prevName === "projects" && proj) currentNode = proj;
    else if (prevName === "certificates" && cert) currentNode = cert;
    else currentNode = rootFS;
    render();
  }

  render();
  return { refresh };
}

function mountMobileExplorer(bodyEl, { onOpenFile, onOpenPdf, getSessionNotes }) {
  let rootFS = getVirtualFS(getSessionNotes ? getSessionNotes() : []);
  let currentFolder = null;
  let filter = "all";

  bodyEl.innerHTML = `
    <div style="display:flex;align-items:center;gap:4px;flex-shrink:0;">
      <button class="retro-btn" data-me="up" type="button" style="display:none;">←</button>
      <div class="exp-path retro-inset" data-me="path">/Portfolio</div>
    </div>
    <div class="mexp-chips" data-me="chips">
      ${[["all","All"],["docs","Docs"],["projects","Projects"],["pdf","PDF"]].map(([k,l]) => `<button class="retro-btn mexp-chip ${k==="all"?"active":""}" data-mf="${k}" type="button">${l}</button>`).join("")}
    </div>
    <div class="file-list retro-inset" data-me="list" style="flex:1;"></div>`;

  const upBtn = bodyEl.querySelector('[data-me="up"]');
  const pathEl = bodyEl.querySelector('[data-me="path"]');
  const listEl = bodyEl.querySelector('[data-me="list"]');

  function render() {
    if (currentFolder) {
      upBtn.style.display = "inline-flex";
      pathEl.textContent = `/Portfolio/${currentFolder.name}`;
    } else {
      upBtn.style.display = "none";
      pathEl.textContent = "/Portfolio";
    }

    let items = currentFolder ? currentFolder.children : rootFS.children;
    if (!currentFolder && filter !== "all") {
      items = getFlatFiles(rootFS).filter(f => f.category === filter);
    }

    listEl.innerHTML = items.length
      ? items.map((item, i) => `
          <button class="file-row-btn" data-mfi="${i}" type="button">
            <span class="file-row-left">
              <span style="font-size:1.15rem;">${item.icon}</span>
              <span class="file-row-name">${item.name}</span>
            </span>
            <span class="file-row-meta">${item.size || ""} ›</span>
          </button>`).join("")
      : `<div style="padding:1rem;text-align:center;color:var(--os-muted);">No files</div>`;

    listEl.querySelectorAll("[data-mfi]").forEach(btn => {
      btn.addEventListener("click", () => {
        const item = items[parseInt(btn.dataset.mfi, 10)];
        if (item.type === "folder") { currentFolder = item; render(); }
        else if (item.isPdf) onOpenPdf();
        else onOpenFile(item);
      });
    });
  }

  upBtn.addEventListener("click", () => { currentFolder = null; render(); });
  bodyEl.querySelectorAll("[data-mf]").forEach(b => b.addEventListener("click", () => {
    filter = b.dataset.mf;
    currentFolder = null;
    bodyEl.querySelectorAll("[data-mf]").forEach(x => x.classList.toggle("active", x === b));
    render();
  }));

  function refresh() {
    rootFS = getVirtualFS(getSessionNotes ? getSessionNotes() : []);
    render();
  }

  render();
  return { refresh };
}

/* ==========================================================================
   F. FULLY ISOLATED createDesktopOS(mountEl, options)
   ========================================================================== */
function createDesktopOS(mountEl, options = {}) {
  const depth = options.depth || 0;
  const isRotated = Boolean(options.rotated);
  const onShutdown = typeof options.onShutdown === "function" ? options.onShutdown : closeRetroOS;
  let osMode = options.initialMode || "dark";
  const sessionId = `pc-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
  let sessionNotes = [];
  let noteCounter = 1;
  let explorerApi = null;

  const root = document.createElement("div");
  root.className = "dos-root";
  root.setAttribute("data-os-mode", osMode);
  root.innerHTML = `
    <canvas class="dos-canvas" aria-hidden="true"></canvas>
    <div class="crt-scanlines" aria-hidden="true"></div>
    <div class="dos-icons"></div>
    <div class="os-watermark dos-watermark" aria-hidden="true">
      <div class="wm-name">${PROFILE.name}</div>
    </div>
    <div class="dos-windows"></div>
    <div class="dos-start-menu retro-bevel">
      <div class="dos-start-rail">SAURAV OS</div>
      <div class="dos-start-list">
        <button class="dos-start-item" data-sopen="terminal" type="button">💻 Agentic Terminal</button>
        <button class="dos-start-item" data-sopen="explorer" type="button">📁 File Explorer</button>
        <button class="dos-start-item" data-sopen="notepad" type="button">📝 Notepad</button>
        <button class="dos-start-item" data-sopen="calculator" type="button">🔢 Calculator</button>
        <button class="dos-start-item" data-sopen="pdf" type="button">📄 PDF Viewer (Resume)</button>
        <button class="dos-start-item" data-sopen="browser" type="button">🌐 Retro Browser</button>
        <button class="dos-start-item" data-sopen="mymobile" type="button">📱 My Mobile</button>
        <div class="dos-start-sep"></div>
        <button class="dos-start-item" data-sact="theme" type="button">◐ <span class="dos-theme-label"></span></button>
        <div class="dos-start-sep"></div>
        <button class="dos-start-item shutdown" data-sact="shutdown" type="button">⏻ Shut Down</button>
      </div>
    </div>
    <div class="dos-taskbar retro-bevel">
      <button class="dos-start-btn" type="button" aria-label="Open Start Menu">START</button>
      <div class="dos-task-tabs"></div>
      <div class="retro-inset dos-clock" style="padding:0.2rem 0.5rem;font-family:var(--font-pixel);font-size:0.44rem;flex-shrink:0;">IST</div>
    </div>`;
  mountEl.innerHTML = "";
  mountEl.appendChild(root);

  const watermarkEl = root.querySelector(".dos-watermark");
  const startBtn = root.querySelector(".dos-start-btn");
  const startMenu = root.querySelector(".dos-start-menu");
  const themeLabel = root.querySelector(".dos-theme-label");

  /* Distinct PC BIOS/POST Bootup Animation */
  const boot = document.createElement("div");
  boot.className = "pc-boot-screen";
  boot.innerHTML = `
    <div class="pc-boot-header">SAURAV-BIOS v2.6 • RETRO WORKSTATION</div>
    <div class="pc-boot-lines"></div>
    <div class="pc-boot-bar"><div class="pc-boot-bar-fill"></div></div>`;
  root.appendChild(boot);
  const linesEl = boot.querySelector(".pc-boot-lines");
  const fillEl = boot.querySelector(".pc-boot-bar-fill");
  const bootLines = [
    "CPU: Neural Agent Core @ 4.20 GHz [OK]",
    "MEM: 65536K Base + AI Context Cache [OK]",
    "MOUNT: C:\\Saurav\\Portfolio ... [OK]",
    "INIT: agentd.service, mcp-router, synthwave-ui [OK]",
    "BOOTING SAURAV DESKTOP OS..."
  ];
  (async () => {
    for (let i = 0; i < bootLines.length; i++) {
      if (!root.isConnected) return;
      const d = document.createElement("div");
      d.textContent = bootLines[i];
      linesEl.appendChild(d);
      fillEl.style.width = `${Math.round(((i + 1) / bootLines.length) * 100)}%`;
      await sleep(165);
    }
    await sleep(180);
    boot.classList.add("fade-out");
    setTimeout(() => boot.remove(), 380);
  })();

  function updateThemeLabel() {
    themeLabel.textContent = osMode === "dark" ? "Theme: Dark → Light" : "Theme: Light → Dark";
  }
  function toggleTheme() {
    osMode = osMode === "dark" ? "light" : "dark";
    root.setAttribute("data-os-mode", osMode);
    updateThemeLabel();
    return osMode;
  }
  updateThemeLabel();

  function closeStartMenu() {
    startMenu.classList.remove("open");
    startBtn.classList.remove("open");
  }
  startBtn.addEventListener("click", e => {
    e.stopPropagation();
    const open = startMenu.classList.toggle("open");
    startBtn.classList.toggle("open", open);
  });
  root.addEventListener("pointerdown", e => {
    if (!e.target.closest(".dos-start-menu") && !e.target.closest(".dos-start-btn")) closeStartMenu();
  });

  function triggerShutdown() {
    closeStartMenu();
    root.classList.add("pc-shutting-down");
    setTimeout(() => {
      const banner = document.createElement("div");
      banner.className = "pc-shutdown-banner";
      banner.innerHTML = `<div>SAURAV OS</div><div style="color:#7ee7a8;font-size:0.42rem;">IT IS NOW SAFE TO TURN OFF YOUR PC</div>`;
      mountEl.appendChild(banner);
      setTimeout(() => {
        alive = false;
        clearInterval(clockIv);
        sessionNotes = [];
        onShutdown();
      }, 420);
    }, 560);
  }

  const canvas = root.querySelector(".dos-canvas");
  const cCtx = canvas.getContext("2d");
  const stars = Array.from({ length: 28 }, () => ({
    x: Math.random() * 1200, y: Math.random() * 700,
    vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.16,
    s: 1.5 + Math.floor(Math.random() * 2), ci: Math.floor(Math.random() * 5)
  }));
  let tick = 0, alive = true;
  function drawGrid() {
    if (!alive || !root.isConnected) return;
    const p = fitCanvas(canvas);
    if (p) {
      tick += 0.006;
      drawSynthwaveBG(cCtx, p.w, p.h, tick, osMode, stars);
    }
    requestAnimationFrame(drawGrid);
  }
  requestAnimationFrame(drawGrid);

  const clockEl = root.querySelector(".dos-clock");
  clockEl.textContent = getClockIST();
  const clockIv = setInterval(() => {
    if (!root.isConnected) { clearInterval(clockIv); return; }
    clockEl.textContent = getClockIST();
  }, 30000);

  const APPS = [
    { id: "terminal", label: "Terminal", glyph: "💻", bg: "#1f7a53" },
    { id: "explorer", label: "Files", glyph: "📁", bg: "#b07d2b" },
    { id: "notepad", label: "Notepad", glyph: "📝", bg: "#4f6478" },
    { id: "calculator", label: "Calc", glyph: "🔢", bg: "#a85d47" },
    { id: "pdf", label: "PDF CV", glyph: "📄", bg: "#6f587a" },
    { id: "browser", label: "Browser", glyph: "🌐", bg: "#3b6f7a" },
    { id: "mymobile", label: "My Mobile", glyph: "📱", bg: "#3d5a47" }
  ];

  const iconsHost = root.querySelector(".dos-icons");
  function renderDesktopIcons() {
    const appHtml = APPS.map(a =>
      `<button class="dos-icon" type="button" data-open="${a.id}"><span class="dos-glyph" style="background:${a.bg};">${a.glyph}</span><span>${a.label}</span></button>`
    ).join("");
    const noteHtml = sessionNotes.map(n =>
      `<button class="dos-icon" type="button" data-open-note="${n.id}"><span class="dos-glyph" style="background:#3d5a47;">📝</span><span>${n.name}</span></button>`
    ).join("");
    iconsHost.innerHTML = appHtml + noteHtml;
    iconsHost.querySelectorAll("[data-open]").forEach(b => b.addEventListener("click", () => openWin(b.dataset.open)));
    iconsHost.querySelectorAll("[data-open-note]").forEach(b => b.addEventListener("click", () => {
      const note = sessionNotes.find(x => x.id === b.dataset.openNote);
      if (note) openInNotepad(note);
    }));
  }
  renderDesktopIcons();

  const winsHost = root.querySelector(".dos-windows");
  const tabsHost = root.querySelector(".dos-task-tabs");
  const openWins = new Map();
  let topZ = 20;

  function syncWatermark() {
    const anyVisible = Array.from(openWins.values()).some(w => !w.classList.contains("hidden-win"));
    watermarkEl.classList.toggle("hidden-wm", anyVisible);
  }

  function renderTaskbar(activeId) {
    tabsHost.innerHTML = Array.from(openWins.keys()).map(id => {
      const app = APPS.find(a => a.id === id);
      return `<button class="retro-btn dos-task-tab ${activeId === id ? "active-tab" : ""}" data-tab="${id}" type="button">${app ? app.label : id}</button>`;
    }).join("");
    tabsHost.querySelectorAll("[data-tab]").forEach(b => b.addEventListener("click", () => openWin(b.dataset.tab)));
    syncWatermark();
  }

  function focusWin(id) {
    const w = openWins.get(id);
    if (w) { w.style.zIndex = ++topZ; renderTaskbar(id); }
  }

  function closeWinById(id) {
    const w = openWins.get(id);
    if (w) { w.remove(); openWins.delete(id); renderTaskbar(); }
  }

  function makeWindow(id, title, wPx, hPx, xPx, yPx) {
    const win = document.createElement("div");
    win.className = "dos-window retro-bevel";
    win.style.width = Math.min(wPx, Math.max(250, root.clientWidth - 20)) + "px";
    win.style.height = Math.min(hPx, Math.max(190, root.clientHeight - 54)) + "px";
    win.style.left = Math.max(0, Math.min(xPx, Math.max(0, root.clientWidth - 260))) + "px";
    win.style.top = Math.max(0, Math.min(yPx, Math.max(0, root.clientHeight - 230))) + "px";
    win.innerHTML = `
      <div class="dos-titlebar">
        <span class="dos-title-text">${title}</span>
        <div class="dos-ctrls">
          <button class="retro-btn dos-ctrl" data-act="min" type="button">_</button>
          <button class="retro-btn dos-ctrl" data-act="max" type="button">□</button>
          <button class="retro-btn dos-ctrl" data-act="close" type="button">×</button>
        </div>
      </div>
      <div class="dos-body"></div>`;
    winsHost.appendChild(win);

    win.addEventListener("pointerdown", () => focusWin(id));
    win.querySelector('[data-act="min"]').addEventListener("click", e => {
      e.stopPropagation();
      win.classList.add("hidden-win");
      renderTaskbar();
    });
    win.querySelector('[data-act="max"]').addEventListener("click", e => {
      e.stopPropagation();
      win.classList.toggle("maximized");
      focusWin(id);
    });
    win.querySelector('[data-act="close"]').addEventListener("click", e => {
      e.stopPropagation();
      closeWinById(id);
    });

    const bar = win.querySelector(".dos-titlebar");
    let drag = false, sx = 0, sy = 0, ox = 0, oy = 0;
    bar.addEventListener("pointerdown", e => {
      if (e.target.closest(".dos-ctrl") || win.classList.contains("maximized")) return;
      drag = true; sx = e.clientX; sy = e.clientY; ox = win.offsetLeft; oy = win.offsetTop;
      focusWin(id);
      bar.setPointerCapture(e.pointerId);
    });
    bar.addEventListener("pointermove", e => {
      if (!drag) return;
      const rawDx = e.clientX - sx;
      const rawDy = e.clientY - sy;
      // Rotate delta back when hosted inside the 90deg clockwise mobile PC Mirror
      const dx = isRotated ? rawDy : rawDx;
      const dy = isRotated ? -rawDx : rawDy;
      const maxX = Math.max(0, root.clientWidth - win.offsetWidth);
      const maxY = Math.max(0, root.clientHeight - 40 - win.offsetHeight);
      win.style.left = Math.min(maxX, Math.max(0, ox + dx)) + "px";
      win.style.top = Math.min(maxY, Math.max(0, oy + dy)) + "px";
    });
    bar.addEventListener("pointerup", () => { drag = false; });

    openWins.set(id, win);
    focusWin(id);
    return win;
  }

  function mountNotepadBody(win, file = null) {
    const body = win.querySelector(".dos-body");
    const isReadOnly = Boolean(file && file.readOnly);
    let currentNoteId = file && !file.readOnly ? file.id : null;
    const titleEl = win.querySelector(".dos-title-text");
    titleEl.textContent = file ? `📝 Notepad - ${file.name}` : "📝 Notepad - New Note";

    if (isReadOnly) {
      body.innerHTML = `
        <div class="np-toolbar">
          <span class="np-readonly-badge">READ-ONLY</span>
          <button class="retro-btn" data-np="new" type="button">NEW NOTE</button>
        </div>
        <textarea class="notepad-area retro-inset" readonly></textarea>`;
      body.querySelector(".notepad-area").value = file.content;
      body.querySelector('[data-np="new"]').addEventListener("click", () => mountNotepadBody(win, null));
    } else {
      body.innerHTML = `
        <div class="np-toolbar">
          <div style="display:flex;gap:4px;">
            <button class="retro-btn" data-np="save" type="button">SAVE</button>
            <button class="retro-btn" data-np="clear" type="button">CLEAR</button>
            <button class="retro-btn" data-np="new" type="button">NEW</button>
          </div>
          <button class="retro-btn" data-np="export" type="button" style="display:${currentNoteId ? "inline-flex" : "none"};">DOWNLOAD JSON</button>
        </div>
        <textarea class="notepad-area retro-inset" placeholder="Write a new note for this session..."></textarea>`;
      const ta = body.querySelector(".notepad-area");
      const exportBtn = body.querySelector('[data-np="export"]');
      ta.value = file ? file.content : "";

      body.querySelector('[data-np="save"]').addEventListener("click", () => {
        const text = ta.value;
        if (!text.trim()) { showToast("Note is empty"); return; }
        const nowIso = new Date().toISOString();
        let saved;
        if (currentNoteId) {
          saved = sessionNotes.find(n => n.id === currentNoteId);
          if (saved) {
            saved.content = text;
            saved.size = formatBytes(text.length);
            saved.metadata.updatedAt = nowIso;
          }
        }
        if (!saved) {
          const fname = `note-${noteCounter++}.txt`;
          saved = {
            id: `${sessionId}-${Date.now()}`,
            name: fname,
            type: "file",
            category: "docs",
            readOnly: false,
            icon: "📝",
            size: formatBytes(text.length),
            content: text,
            metadata: {
              sessionId,
              source: "Desktop OS",
              createdAt: nowIso,
              updatedAt: nowIso,
              bytes: text.length
            }
          };
          sessionNotes.push(saved);
          currentNoteId = saved.id;
        }
        titleEl.textContent = `📝 Notepad - ${saved.name}`;
        exportBtn.style.display = "inline-flex";
        renderDesktopIcons();
        if (explorerApi) explorerApi.refresh();
        showToast(`Saved ${saved.name} to Desktop & Files`);
      });

      body.querySelector('[data-np="clear"]').addEventListener("click", () => { ta.value = ""; });
      body.querySelector('[data-np="new"]').addEventListener("click", () => mountNotepadBody(win, null));
      exportBtn.addEventListener("click", () => {
        const note = sessionNotes.find(n => n.id === currentNoteId);
        if (note) downloadNoteWithMeta(note);
      });
    }
  }

  function openInNotepad(file) {
    const win = openWin("notepad", { fresh: false });
    if (!win) return;
    mountNotepadBody(win, file);
  }

  function openWin(id, opts = {}) {
    closeStartMenu();
    if (openWins.has(id)) {
      const existing = openWins.get(id);
      existing.classList.remove("hidden-win");
      focusWin(id);
      if (id === "notepad" && opts.fresh !== false) mountNotepadBody(existing, null);
      if (id === "explorer" && explorerApi) explorerApi.refresh();
      return existing;
    }
    const idx = openWins.size;
    const ox = 104 + (idx % 4) * 24;
    const oy = 28 + (idx % 4) * 22;

    if (id === "terminal") {
      const w = makeWindow(id, "💻 Agentic Terminal", 470, 330, ox, oy);
      const body = w.querySelector(".dos-body");
      body.style.padding = "4px";
      body.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;gap:3px;">
          ${["help","whoami","exp","projects","skills","certs","contact","theme","ls","clear"].map(c => `<button class="retro-btn" data-tcmd="${c}" type="button">${c}</button>`).join("")}
        </div>
        <div class="retro-term retro-inset"></div>
        <form class="term-row retro-inset" autocomplete="off"><span>saurav&gt;</span><input class="term-input" type="text" placeholder="command..." /><button class="retro-btn" type="submit">RUN</button></form>`;
      const log = body.querySelector(".retro-term");
      const inp = body.querySelector(".term-input");
      body.querySelectorAll("[data-tcmd]").forEach(b => b.addEventListener("click", () => streamAgentReply(log, b.dataset.tcmd, { toggleTheme })));
      body.querySelector("form").addEventListener("submit", e => {
        e.preventDefault();
        if (inp.value.trim()) streamAgentReply(log, inp.value, { toggleTheme });
        inp.value = "";
      });
      streamAgentReply(log, "whoami", { toggleTheme });
      return w;
    }

    if (id === "explorer") {
      const w = makeWindow(id, "📁 File Explorer", 520, 350, ox, oy);
      explorerApi = mountPCExplorer(w.querySelector(".dos-body"), {
        getSessionNotes: () => sessionNotes,
        onOpenFile: file => openInNotepad(file),
        onOpenPdf: () => openWin("pdf")
      });
      return w;
    }

    if (id === "notepad") {
      const w = makeWindow(id, "📝 Notepad - New Note", 430, 310, ox, oy);
      mountNotepadBody(w, null);
      return w;
    }

    if (id === "calculator") {
      const w = makeWindow(id, "🔢 Calculator", 270, 310, ox, oy);
      const body = w.querySelector(".dos-body");
      body.innerHTML = `<div class="calc-display retro-inset">0</div><div class="calc-grid"></div>`;
      wireCalculator(body.querySelector(".calc-display"), body.querySelector(".calc-grid"));
      return w;
    }

    if (id === "pdf") {
      const w = makeWindow(id, "📄 PDF Viewer - cv.pdf", 560, 440, ox, oy);
      const body = w.querySelector(".dos-body");
      let zoom = 1;
      body.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
          <span>Curriculum Vitae</span>
          <div style="display:flex;gap:3px;">
            <button class="retro-btn" data-z="-0.1" type="button">-</button>
            <button class="retro-btn" data-z="0.1" type="button">+</button>
            <a class="retro-btn" href="${PROFILE.cv}" target="_blank" rel="noopener noreferrer">Open ↗</a>
            <a class="retro-btn" href="${PROFILE.cv}" download>Save</a>
          </div>
        </div>
        <div class="retro-inset" style="flex:1;overflow:auto;background:var(--os-bevel-mid);">
          <div class="pdf-embed-wrap" style="width:100%;height:100%;transform-origin:top left;">
            <object data="${PROFILE.cv}#toolbar=1&navpanes=0&view=FitH" type="application/pdf" width="100%" height="100%" style="display:block;border:none;">
              <div style="padding:1rem;text-align:center;color:var(--os-ink);font-family:var(--font-vt);font-size:1.15rem;">
                <p style="margin-bottom:0.6rem;">Preview requires the CV file to be present.</p>
                <a class="retro-btn" href="${PROFILE.cv}" target="_blank" rel="noopener noreferrer">Open cv.pdf ↗</a>
              </div>
            </object>
          </div>
        </div>`;
      const wrap = body.querySelector(".pdf-embed-wrap");
      body.querySelectorAll("[data-z]").forEach(b => b.addEventListener("click", () => {
        zoom = Math.min(1.8, Math.max(0.7, zoom + parseFloat(b.dataset.z)));
        wrap.style.width = (zoom * 100) + "%";
        wrap.style.height = (zoom * 100) + "%";
      }));
      return w;
    }

    if (id === "browser") {
      const w = makeWindow(id, "🌐 Retro Browser", 520, 370, ox, oy);
      const body = w.querySelector(".dos-body");
      body.innerHTML = `
        <div style="display:flex;gap:4px;align-items:center;">
          <button class="retro-btn" data-br="reload" type="button">↻</button>
          <input class="browser-url retro-inset" type="text" value="https://saurav6422.github.io/portfolio-web/" readonly />
          <button class="retro-btn" data-br="live" type="button">Portfolio ↗</button>
        </div>
        <div class="browser-viewport retro-inset"></div>`;
      const vp = body.querySelector(".browser-viewport");
      body.querySelector('[data-br="reload"]').addEventListener("click", () => renderBrowserVisit(vp));
      body.querySelector('[data-br="live"]').addEventListener("click", closeRetroOS);
      renderBrowserVisit(vp);
      return w;
    }

    if (id === "mymobile") {
      if (depth >= 1) {
        const w = makeWindow(id, "📱 My Mobile", 310, 190, ox, oy);
        w.querySelector(".dos-body").innerHTML = `<div class="retro-inset" style="padding:0.85rem;text-align:center;">Nested phone mirroring is disabled inside a mirrored session.</div>`;
        return w;
      }
      const w = makeWindow(id, "📱 My Mobile (Full Mirror)", 330, 580, Math.min(ox + 220, root.clientWidth - 340), 12);
      const body = w.querySelector(".dos-body");
      body.classList.add("mobile-mirror-body");
      createMobileOS(body, {
        depth: depth + 1,
        embedded: true,
        onPowerOff: () => closeWinById("mymobile")
      });
      return w;
    }
  }

  iconsHost.querySelectorAll("[data-open]").forEach(b => b.addEventListener("click", () => openWin(b.dataset.open)));
  startMenu.querySelectorAll("[data-sopen]").forEach(b => b.addEventListener("click", () => openWin(b.dataset.sopen)));
  startMenu.querySelector('[data-sact="theme"]').addEventListener("click", () => { toggleTheme(); closeStartMenu(); });
  startMenu.querySelector('[data-sact="shutdown"]').addEventListener("click", triggerShutdown);

  return { openWin, destroy: () => { alive = false; clearInterval(clockIv); sessionNotes = []; } };
}

/* ==========================================================================
   G. FULLY ISOLATED createMobileOS(mountEl, options)
   ========================================================================== */
function createMobileOS(mountEl, options = {}) {
  const depth = options.depth || 0;
  const embedded = Boolean(options.embedded);
  const onPowerOff = typeof options.onPowerOff === "function" ? options.onPowerOff : closeRetroOS;
  let osMode = options.initialMode || "dark";
  const sessionId = `mob-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
  let sessionNotes = [];
  let noteCounter = 1;
  let explorerApi = null;

  const shell = document.createElement("div");
  shell.className = "mos-shell";
  shell.setAttribute("data-os-mode", osMode);
  shell.innerHTML = `
    <div class="phone-bezel ${embedded ? "embedded" : ""}">
      <div class="phone-top-hw" aria-hidden="true">
        <span class="phone-cam"></span>
        <span class="phone-speaker"></span>
      </div>
      <div class="phone-screen-frame">
        <div class="mos-root" data-os-mode="${osMode}">
          <canvas class="mos-canvas" aria-hidden="true"></canvas>
          <div class="mos-statusbar">
            <span>SKB-5G</span>
            <span class="mos-clock">IST</span>
            <div style="display:flex;align-items:center;gap:6px;">
              <button class="mos-mode-btn" type="button" title="Toggle Phone Theme" style="font-size:0.66rem;">◐</button>
              <span>100%</span>
            </div>
          </div>
          <div class="mos-home">
            <div class="mos-grid"></div>
          </div>
          <div class="os-watermark mos-watermark" aria-hidden="true">
            <div class="wm-name">${PROFILE.name}</div>
          </div>
          <div class="mos-apps"></div>
          <div class="mos-nav">
            <button class="retro-btn mos-nav-btn" data-mnav="back" type="button" aria-label="Back">◀</button>
            <button class="retro-btn mos-nav-btn" data-mnav="home" type="button" aria-label="Home">●</button>
            <button class="retro-btn mos-nav-btn" data-mnav="recents" type="button" aria-label="Recent Apps">■</button>
          </div>
        </div>
      </div>
    </div>`;
  mountEl.innerHTML = "";
  mountEl.appendChild(shell);

  const root = shell.querySelector(".mos-root");
  const watermarkEl = root.querySelector(".mos-watermark");

  /* Distinct Mobile OS Bootup Animation */
  const boot = document.createElement("div");
  boot.className = "mob-boot-screen";
  boot.innerHTML = `
    <div class="mob-boot-logo">SKB</div>
    <div class="mob-boot-sub">SAURAV MOBILE OS</div>
    <div class="mob-boot-progress"><div class="mob-boot-progress-fill"></div></div>`;
  root.appendChild(boot);
  setTimeout(() => {
    boot.classList.add("fade-out");
    setTimeout(() => boot.remove(), 360);
  }, 1150);

  function toggleTheme() {
    osMode = osMode === "dark" ? "light" : "dark";
    shell.setAttribute("data-os-mode", osMode);
    root.setAttribute("data-os-mode", osMode);
    return osMode;
  }
  shell.querySelector(".mos-mode-btn").addEventListener("click", toggleTheme);

  function triggerPowerOff() {
    const shut = document.createElement("div");
    shut.className = "mob-shutdown-screen";
    shut.innerHTML = `<div class="mob-spinner"></div><div>Powering off…</div>`;
    root.appendChild(shut);
    setTimeout(() => {
      alive = false;
      clearInterval(clockIv);
      sessionNotes = [];
      onPowerOff();
    }, 680);
  }

  const canvas = root.querySelector(".mos-canvas");
  const mCtx = canvas.getContext("2d");
  const mStars = Array.from({ length: 24 }, () => ({
    x: Math.random() * 400, y: Math.random() * 350,
    vx: (Math.random() - 0.5) * 0.2, vy: (Math.random() - 0.5) * 0.12,
    s: 1.5 + Math.floor(Math.random() * 2), ci: Math.floor(Math.random() * 5)
  }));
  let tick = 0, alive = true;
  function drawWave() {
    if (!alive || !root.isConnected) return;
    const m = fitCanvas(canvas);
    if (m) {
      tick += 0.006;
      drawSynthwaveBG(mCtx, m.w, m.h, tick, osMode, mStars);
    }
    requestAnimationFrame(drawWave);
  }
  requestAnimationFrame(drawWave);

  const clockEl = root.querySelector(".mos-clock");
  clockEl.textContent = getClockIST();
  const clockIv = setInterval(() => {
    if (!root.isConnected) { clearInterval(clockIv); return; }
    clockEl.textContent = getClockIST();
  }, 30000);

  const APPS = [
    { id: "assistant", label: "Assistant", glyph: "🤖", bg: "#1f7a53" },
    { id: "files", label: "Files", glyph: "📁", bg: "#b07d2b" },
    { id: "notepad", label: "Notepad", glyph: "📝", bg: "#4f6478" },
    { id: "calculator", label: "Calc", glyph: "🔢", bg: "#a85d47" },
    { id: "pdf", label: "Resume", glyph: "📄", bg: "#6f587a" },
    { id: "browser", label: "Browser", glyph: "🌐", bg: "#3b6f7a" },
    { id: "contact", label: "Contact", glyph: "📬", bg: "#8e7699" },
    { id: "pcmirror", label: "PC Mirror", glyph: "🖥", bg: "#3d5a47" },
    { id: "theme", label: "Theme", glyph: "◐", bg: "#587d64" },
    { id: "poweroff", label: "Power Off", glyph: "⏻", bg: "#863d2d" }
  ];

  const gridHost = root.querySelector(".mos-grid");
  gridHost.innerHTML = APPS.map(a =>
    `<button class="mos-app-btn" data-mopen="${a.id}" type="button"><span class="mos-tile" style="background:${a.bg};">${a.glyph}</span><span>${a.label}</span></button>`
  ).join("");

  const appsHost = root.querySelector(".mos-apps");
  const openApps = new Map();
  const stack = [];

  function syncWatermark() {
    const anyOpen = appsHost.querySelectorAll(".mos-app-view.open").length > 0;
    watermarkEl.classList.toggle("hidden-wm", anyOpen);
  }

  function hideAll() {
    appsHost.querySelectorAll(".mos-app-view").forEach(v => v.classList.remove("open"));
    syncWatermark();
  }
  function closeAppById(id) {
    const el = openApps.get(id);
    if (el) { el.remove(); openApps.delete(id); }
    const idx = stack.indexOf(id);
    if (idx >= 0) stack.splice(idx, 1);
    syncWatermark();
  }
  function createAppView(id, title) {
    const view = document.createElement("div");
    view.className = "mos-app-view";
    view.innerHTML = `<div class="mos-app-head"><span>${title}</span></div><div class="mos-app-body"></div>`;
    appsHost.appendChild(view);
    openApps.set(id, view);
    return view;
  }
  function mountMobileNotepadBody(view, file = null) {
    const body = view.querySelector(".mos-app-body");
    const isReadOnly = Boolean(file && file.readOnly);
    let currentNoteId = file && !file.readOnly ? file.id : null;
    const headEl = view.querySelector(".mos-app-head span");
    headEl.textContent = file ? `📝 ${file.name}` : "📝 New Note";

    if (isReadOnly) {
      body.innerHTML = `
        <div class="np-toolbar">
          <span class="np-readonly-badge">READ-ONLY</span>
          <button class="retro-btn" data-mnp="new" type="button">NEW</button>
        </div>
        <textarea class="notepad-area retro-inset" readonly></textarea>`;
      body.querySelector(".notepad-area").value = file.content;
      body.querySelector('[data-mnp="new"]').addEventListener("click", () => mountMobileNotepadBody(view, null));
    } else {
      body.innerHTML = `
        <div class="np-toolbar">
          <div style="display:flex;gap:3px;">
            <button class="retro-btn" data-mnp="save" type="button">SAVE</button>
            <button class="retro-btn" data-mnp="clear" type="button">CLEAR</button>
            <button class="retro-btn" data-mnp="new" type="button">NEW</button>
          </div>
          <button class="retro-btn" data-mnp="export" type="button" style="display:${currentNoteId ? "inline-flex" : "none"};">JSON</button>
        </div>
        <textarea class="notepad-area retro-inset" placeholder="Write a new note for this session..."></textarea>`;
      const ta = body.querySelector(".notepad-area");
      const exportBtn = body.querySelector('[data-mnp="export"]');
      ta.value = file ? file.content : "";

      body.querySelector('[data-mnp="save"]').addEventListener("click", () => {
        const text = ta.value;
        if (!text.trim()) { showToast("Note is empty"); return; }
        const nowIso = new Date().toISOString();
        let saved;
        if (currentNoteId) {
          saved = sessionNotes.find(n => n.id === currentNoteId);
          if (saved) {
            saved.content = text;
            saved.size = formatBytes(text.length);
            saved.metadata.updatedAt = nowIso;
          }
        }
        if (!saved) {
          const fname = `note-${noteCounter++}.txt`;
          saved = {
            id: `${sessionId}-${Date.now()}`,
            name: fname,
            type: "file",
            category: "docs",
            readOnly: false,
            icon: "📝",
            size: formatBytes(text.length),
            content: text,
            metadata: {
              sessionId,
              source: "Mobile OS",
              createdAt: nowIso,
              updatedAt: nowIso,
              bytes: text.length
            }
          };
          sessionNotes.push(saved);
          currentNoteId = saved.id;
        }
        headEl.textContent = `📝 ${saved.name}`;
        exportBtn.style.display = "inline-flex";
        if (explorerApi) explorerApi.refresh();
        showToast(`Saved ${saved.name} to Files`);
      });

      body.querySelector('[data-mnp="clear"]').addEventListener("click", () => { ta.value = ""; });
      body.querySelector('[data-mnp="new"]').addEventListener("click", () => mountMobileNotepadBody(view, null));
      exportBtn.addEventListener("click", () => {
        const note = sessionNotes.find(n => n.id === currentNoteId);
        if (note) downloadNoteWithMeta(note);
      });
    }
  }

  function openInNotepad(file) {
    const v = openApp("notepad", { fresh: false });
    if (!v) return;
    mountMobileNotepadBody(v, file);
  }

  function openApp(id, opts = {}) {
    if (id === "theme") { toggleTheme(); return; }
    if (id === "poweroff") { triggerPowerOff(); return; }

    hideAll();
    if (openApps.has(id)) {
      const existing = openApps.get(id);
      existing.classList.add("open");
      if (stack[stack.length - 1] !== id) stack.push(id);
      if (id === "notepad" && opts.fresh !== false) mountMobileNotepadBody(existing, null);
      if (id === "files" && explorerApi) explorerApi.refresh();
      syncWatermark();
      return existing;
    }
    const meta = APPS.find(a => a.id === id);
    const v = createAppView(id, `${meta ? meta.glyph : ""} ${meta ? meta.label : id}`);
    const body = v.querySelector(".mos-app-body");

    if (id === "assistant") {
      body.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;gap:3px;">
          ${["whoami","exp","projects","skills","certs","contact","theme","clear"].map(c => `<button class="retro-btn" data-ac="${c}" type="button">${c}</button>`).join("")}
        </div>
        <div class="retro-term retro-inset"></div>
        <form class="term-row retro-inset" autocomplete="off"><span>&gt;</span><input class="term-input" type="text" placeholder="Ask assistant..." /><button class="retro-btn" type="submit">GO</button></form>`;
      const log = body.querySelector(".retro-term");
      const inp = body.querySelector(".term-input");
      body.querySelectorAll("[data-ac]").forEach(b => b.addEventListener("click", () => streamAgentReply(log, b.dataset.ac, { toggleTheme })));
      body.querySelector("form").addEventListener("submit", e => {
        e.preventDefault();
        if (inp.value.trim()) streamAgentReply(log, inp.value, { toggleTheme });
        inp.value = "";
      });
      streamAgentReply(log, "whoami", { toggleTheme });
    } else if (id === "files") {
      explorerApi = mountMobileExplorer(body, {
        getSessionNotes: () => sessionNotes,
        onOpenFile: file => openInNotepad(file),
        onOpenPdf: () => openApp("pdf")
      });
    } else if (id === "notepad") {
      mountMobileNotepadBody(v, null);
    } else if (id === "calculator") {
      body.innerHTML = `<div class="calc-display retro-inset">0</div><div class="calc-grid"></div>`;
      wireCalculator(body.querySelector(".calc-display"), body.querySelector(".calc-grid"));
    } else if (id === "pdf") {
      let zoom = 1;
      body.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
          <span>Curriculum Vitae</span>
          <div style="display:flex;gap:3px;">
            <button class="retro-btn" data-mz="-0.1" type="button">-</button>
            <button class="retro-btn" data-mz="0.1" type="button">+</button>
            <a class="retro-btn" href="${PROFILE.cv}" target="_blank" rel="noopener noreferrer">Open</a>
            <a class="retro-btn" href="${PROFILE.cv}" download>Save</a>
          </div>
        </div>
        <div class="retro-inset" style="flex:1;overflow:auto;background:var(--os-bevel-mid);">
          <div class="pdf-embed-wrap" style="width:100%;height:100%;">
            <object data="${PROFILE.cv}#toolbar=1&navpanes=0&view=FitH" type="application/pdf" width="100%" height="100%" style="display:block;border:none;">
              <div style="padding:0.9rem;text-align:center;color:var(--os-ink);font-family:var(--font-vt);font-size:1.1rem;">
                <p style="margin-bottom:0.6rem;">CV preview is unavailable in this browser.</p>
                <a class="retro-btn" href="${PROFILE.cv}" target="_blank" rel="noopener noreferrer">Open cv.pdf ↗</a>
              </div>
            </object>
          </div>
        </div>`;
      const wrap = body.querySelector(".pdf-embed-wrap");
      body.querySelectorAll("[data-mz]").forEach(b => b.addEventListener("click", () => {
        zoom = Math.min(1.8, Math.max(0.7, zoom + parseFloat(b.dataset.mz)));
        wrap.style.width = (zoom * 100) + "%";
        wrap.style.height = (zoom * 100) + "%";
      }));
    } else if (id === "browser") {
      body.innerHTML = `
        <div style="display:flex;gap:3px;"><input class="browser-url retro-inset" value="saurav6422.github.io/portfolio-web" readonly /><button class="retro-btn" data-mb="reload" type="button">↻</button></div>
        <div class="browser-viewport retro-inset"></div>`;
      const vp = body.querySelector(".browser-viewport");
      body.querySelector('[data-mb="reload"]').addEventListener("click", () => renderBrowserVisit(vp));
      renderBrowserVisit(vp);
    } else if (id === "contact") {
      body.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:0.45rem;justify-content:center;align-items:center;text-align:center;flex:1;">
          <div style="font-size:1.25rem;font-weight:700;">${PROFILE.email}</div>
          <button class="retro-btn" style="width:100%;" type="button" onclick="copyEmail()">Copy Email</button>
          <button class="retro-btn" style="width:100%;" type="button" onclick="openMailModal()">Send Mail</button>
          <a class="retro-btn" style="width:100%;" href="${PROFILE.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a class="retro-btn" style="width:100%;" href="${PROFILE.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        </div>`;
    } else if (id === "pcmirror") {
      if (depth >= 1) {
        body.innerHTML = `<div class="retro-inset" style="padding:0.75rem;text-align:center;">Nested PC mirroring is disabled inside a mirrored session.</div>`;
      } else {
        body.style.padding = "0";
        body.style.overflow = "hidden";
        const stage = document.createElement("div");
        stage.className = "mirror-rotate-stage";
        const rotHost = document.createElement("div");
        rotHost.className = "mirror-rotated-host";
        stage.appendChild(rotHost);
        body.appendChild(stage);

        v.classList.add("open");
        stack.push(id);
        syncWatermark();

        function sizeRotated() {
          const sw = stage.clientWidth;
          const sh = stage.clientHeight;
          if (sw > 0 && sh > 0) {
            rotHost.style.width = sh + "px";
            rotHost.style.height = sw + "px";
          }
        }
        sizeRotated();
        requestAnimationFrame(sizeRotated);
        if (window.ResizeObserver) {
          const ro = new ResizeObserver(sizeRotated);
          ro.observe(stage);
        }
        createDesktopOS(rotHost, {
          depth: depth + 1,
          rotated: true,
          initialMode: osMode,
          onShutdown: () => {
            closeAppById("pcmirror");
            hideAll();
          }
        });
        return v;
      }
    }

    v.classList.add("open");
    stack.push(id);
    syncWatermark();
    return v;
  }

  function showRecents() {
    hideAll();
    let rec = openApps.get("__recents__");
    if (!rec) {
      rec = document.createElement("div");
      rec.className = "mos-app-view";
      rec.innerHTML = `<div class="mos-app-head"><span>■ Recent Apps</span></div><div class="mos-app-body"></div>`;
      appsHost.appendChild(rec);
      openApps.set("__recents__", rec);
    }
    const body = rec.querySelector(".mos-app-body");
    const list = Array.from(openApps.keys()).filter(k => k !== "__recents__");
    body.innerHTML = list.length
      ? list.map(id => {
          const m = APPS.find(a => a.id === id);
          return `<div class="retro-inset" style="padding:0.45rem;display:flex;justify-content:space-between;align-items:center;">
            <button class="retro-btn" data-rj="${id}" type="button">${m ? m.glyph + " " + m.label : id}</button>
            <button class="retro-btn" style="background:var(--os-terra);color:#fff;" data-rc="${id}" type="button">×</button>
          </div>`;
        }).join("")
      : `<div style="text-align:center;color:var(--os-muted);padding:1rem;">No recent apps.</div>`;
    body.querySelectorAll("[data-rj]").forEach(b => b.addEventListener("click", () => openApp(b.dataset.rj)));
    body.querySelectorAll("[data-rc]").forEach(b => b.addEventListener("click", () => {
      closeAppById(b.dataset.rc);
      showRecents();
    }));
    rec.classList.add("open");
    syncWatermark();
  }

  gridHost.querySelectorAll("[data-mopen]").forEach(b => b.addEventListener("click", () => openApp(b.dataset.mopen)));
  root.querySelector('[data-mnav="home"]').addEventListener("click", hideAll);
  root.querySelector('[data-mnav="recents"]').addEventListener("click", showRecents);
  root.querySelector('[data-mnav="back"]').addEventListener("click", () => {
    const rec = openApps.get("__recents__");
    if (rec && rec.classList.contains("open")) { rec.classList.remove("open"); syncWatermark(); return; }
    stack.pop();
    const prev = stack[stack.length - 1];
    if (prev && openApps.has(prev)) openApp(prev);
    else hideAll();
  });

  return { openApp, destroy: () => { alive = false; clearInterval(clockIv); sessionNotes = []; } };
}

/* ==========================================================================
   H. OVERLAY LAUNCHER & ⌘K COMMAND PALETTE
   ========================================================================== */
const retroOverlay = document.getElementById("retroOverlay");
function openRetroOS(mode) {
  retroOverlay.innerHTML = "";
  retroOverlay.classList.add("open");
  document.body.classList.add("os-locked");
  const launchMode = htmlEl.dataset.mode || "dark";
  if (mode === "pc") {
    createDesktopOS(retroOverlay, {
      depth: 0,
      initialMode: launchMode,
      onShutdown: closeRetroOS
    });
  } else {
    const stage = document.createElement("div");
    stage.className = "mobile-stage";
    retroOverlay.appendChild(stage);
    createMobileOS(stage, {
      depth: 0,
      embedded: false,
      initialMode: launchMode,
      onPowerOff: closeRetroOS
    });
  }
}
function closeRetroOS() {
  retroOverlay.classList.remove("open");
  document.body.classList.remove("os-locked");
  retroOverlay.innerHTML = "";
}

const COMMANDS = [
  { label: "Jump to Journey", group: "Nav", run: () => location.hash = "#experience" },
  { label: "Jump to Skills", group: "Nav", run: () => location.hash = "#skills" },
  { label: "Jump to Projects", group: "Nav", run: () => location.hash = "#projects" },
  { label: "Jump to Certificates", group: "Nav", run: () => location.hash = "#certificates" },
  { label: "Jump to Contact", group: "Nav", run: () => location.hash = "#contact" },
  { label: "Launch Retro PC Desktop", group: "OS", run: () => openRetroOS("pc") },
  { label: "Launch Retro Mobile OS", group: "OS", run: () => openRetroOS("mobile") },
  { label: "Toggle Portfolio Light / Dark", group: "Theme", run: () => togglePortfolioMode() },
  { label: "Open CV Modal", group: "Action", run: () => openCVModal() },
  { label: "Copy Email", group: "Contact", run: () => copyEmail() },
  { label: "Open GitHub", group: "Link", run: () => window.open(PROFILE.github, "_blank", "noopener,noreferrer") },
  { label: "Open LinkedIn", group: "Link", run: () => window.open(PROFILE.linkedin, "_blank", "noopener,noreferrer") }
];
const cmdBackdrop = document.getElementById("cmdBackdrop");
const cmdInput = document.getElementById("cmdInput");
const cmdList = document.getElementById("cmdList");

function renderCmds(q = "") {
  const k = q.trim().toLowerCase();
  const filtered = COMMANDS.filter(c => c.label.toLowerCase().includes(k) || c.group.toLowerCase().includes(k));
  cmdList.innerHTML = filtered.length
    ? filtered.map((c, i) => `<button class="cmd-row" type="button" data-ci="${i}"><span>${c.label}</span><span style="font-family:var(--font-mono);font-size:0.68rem;color:var(--ink-soft);">${c.group}</span></button>`).join("")
    : `<div style="padding:1rem;color:var(--ink-soft);font-size:0.86rem;">No matches.</div>`;
  cmdList.querySelectorAll(".cmd-row").forEach(b => b.onclick = () => {
    filtered[parseInt(b.dataset.ci, 10)].run();
    cmdBackdrop.classList.remove("open");
  });
}
function openCmd() {
  cmdBackdrop.classList.add("open");
  cmdInput.value = "";
  renderCmds("");
  setTimeout(() => cmdInput.focus(), 40);
}
document.getElementById("cmdBtn").addEventListener("click", openCmd);
cmdInput.addEventListener("input", () => renderCmds(cmdInput.value));
cmdBackdrop.addEventListener("click", e => { if (e.target === cmdBackdrop) cmdBackdrop.classList.remove("open"); });
document.addEventListener("keydown", e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    cmdBackdrop.classList.contains("open") ? cmdBackdrop.classList.remove("open") : openCmd();
  } else if (e.key === "Escape") {
    cmdBackdrop.classList.remove("open");
    closeCVModal();
    closeMailModal();
    closeRetroOS();
  }
});
