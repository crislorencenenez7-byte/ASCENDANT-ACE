"use strict";

const $ = (id) => document.getElementById(id);

const home = $("home");
const identity = $("identity");
const login = $("login");
const portal = $("portal");
const enterBtn = $("enterBtn");
const loginBtn = $("loginBtn");
const backBtn = $("backBtn");
const logoutBtn = $("logoutBtn");
const memberName = $("memberName");
const loginError = $("loginError");
const welcomeName = $("welcomeName");
const welcomeRole = $("welcomeRole");
const pageContent = $("pageContent");

const members = {
  "jmtzy": { name: "JMTzy", role: "EXP LANE" },
  "crissss": { name: "Crissss", role: "JUNGLE" },
  "merryqt": { name: "Merryqt", role: "MID LANE" },
  "zxruthless": { name: "ZxRuthless", role: "ROAM" },
  "vhintzy_offial": { name: "VhinTzy_Offial", role: "GOLD LANE" }
};

const shotcalls = [
  ["GROUP UP", "Magtipon kasama ang squad bago magsimula ang team fight."],
  ["ROTATE", "Lumipat sa ibang lane o objective kasama ang teammates."],
  ["COLLAPSE", "Sabay-sabay na umatake sa napiling target."],
  ["RETREAT", "Umatras at huwag ipilit ang laban."],
  ["DISENGAGE", "Itigil ang laban at lumayo sa kalaban."],
  ["INITIATE", "Simulan ang team fight kapag may magandang pagkakataon."],
  ["CONTEST", "Makipag-agawan sa objective kung kaya ng team."],
  ["SECURE", "Siguraduhing makuha ang objective."],
  ["RESET", "Bumalik, mag-heal, bumili at maghanda ulit."],
  ["FREE HIT", "Atakihin ang ligtas na target nang walang pressure."],
  ["PICK OFF", "Sikaping mahuli ang kalaban na hiwalay sa team."],
  ["SPLIT PUSH", "Mag-pressure sa ibang lane habang abala ang kalaban."],
  ["PEEL", "Protektahan ang damage dealer ng team."],
  ["CHECK BUSH", "Tingnan ang bush nang may tamang suporta."],
  ["DON'T FORCE", "Huwag ipilit ang laban kapag dehado."]
];

const roleGuides = [
  ["EXP LANE", "JMTzy", "Panatilihin ang lane pressure, bantayan ang map at tumulong sa Turtle o team fight."],
  ["JUNGLE", "Crissss", "Unahin ang farming efficiency, Turtle/Lord timing at objective coordination."],
  ["MID LANE", "Merryqt", "I-clear ang wave at tumulong sa rotations para magkaroon ng numerical advantage."],
  ["ROAM", "ZxRuthless", "Magbigay ng vision, protektahan ang teammates at mag-initiate kapag handa ang team."],
  ["GOLD LANE", "VhinTzy_Offial", "Mag-farm nang ligtas, panatilihin ang positioning at magbigay ng damage sa tamang oras."]
];

const trainingTasks = [
  "Warm-up bago mag-ranked",
  "I-check ang minimap nang regular",
  "Pag-usapan ang draft at team composition",
  "Mag-practice ng role-specific combos",
  "I-review ang mga pagkakamali pagkatapos ng match",
  "Mag-coordinate sa Turtle at Lord objectives",
  "Panatilihin ang maayos na communication"
];

let currentMember = null;
let isCrissssAdmin = false;

function show(element) {
  [home, identity, login, portal].forEach(section => {
    section.classList.add("hidden");
  });

  if (element === home) {
    home.classList.remove("hidden");
    identity.classList.remove("hidden");
  } else {
    element.classList.remove("hidden");
  }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function openLogin() {
  loginError.textContent = "";
  memberName.value = "";
  const pwWrap = $("adminPasswordWrap");
  if (pwWrap) pwWrap.classList.add("hidden");
  if ($("adminPassword")) $("adminPassword").value = "";
  show(login);
  memberName.focus();
}

memberName.addEventListener("input", () => {
  const isCrissss = memberName.value.trim().toLowerCase() === "crissss";
  $("adminPasswordWrap").classList.toggle("hidden", !isCrissss);
  if (!isCrissss) $("adminPassword").value = "";
});

function authorize() {
  const key = memberName.value.trim().toLowerCase();
  const member = members[key];

  if (key === "crissss" && $("adminPassword").value !== "1234") {
    loginError.textContent = "Crissss admin password required or incorrect.";
    return;
  }

  if (!member) {
    loginError.textContent = "Name not recognized. Use your registered squad name.";
    return;
  }

  currentMember = member;
  isCrissssAdmin = key === "crissss";
  welcomeName.textContent = member.name;
  welcomeRole.textContent = member.role + " • ASCENDANT EMPIRE";
  logoutBtn.classList.remove("hidden");

  show(portal);
  renderPage("dashboard");
}

function logout() {
  currentMember = null;
  isCrissssAdmin = false;
  logoutBtn.classList.add("hidden");
  show(home);
}


function paintAnnouncementBanner() {
  const banner = $("announcementBanner");
  if (!banner) return;
  let posts = [];
  try {
    posts = JSON.parse(localStorage.getItem("ace-announcements") || "[]");
    if (!Array.isArray(posts)) posts = [];
  } catch {
    posts = [];
  }
  if (!posts.length) {
    banner.classList.add("hidden");
    banner.innerHTML = "";
    return;
  }
  banner.innerHTML = `
    <div class="ace-banner-heading">📢 ACE SQUAD ANNOUNCEMENTS</div>
    ${posts.slice(0, 3).map(post => `
      <article class="ace-banner-post">
        <strong>${escapeHTML(post.author || "ACE ADMIN")}</strong>
        <span>${escapeHTML(post.date || "")}</span>
        <p>${escapeHTML(post.text || "")}</p>
      </article>
    `).join("")}
  `;
  banner.classList.remove("hidden");
}


let seasonCountdownInterval = null;

function updateSeasonCountdown() {
  const display = $("seasonCountdown");

  if (seasonCountdownInterval) {
    clearInterval(seasonCountdownInterval);
    seasonCountdownInterval = null;
  }

  if (!display) return;

  // December 16, 2026 at 4:00 PM in the Philippines (UTC+8).
  const target = Date.UTC(2026, 11, 16, 8, 0, 0);

  function tick() {
    const remaining = target - Date.now();

    if (remaining <= 0) {
      display.innerHTML = '<div class="ace-season-ended">NEW SEASON BEGUN</div>';
      if (seasonCountdownInterval) {
        clearInterval(seasonCountdownInterval);
        seasonCountdownInterval = null;
      }
      return;
    }

    const totalSeconds = Math.floor(remaining / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const parts = [
      [days, "DAYS"],
      [hours, "HOURS"],
      [minutes, "MINUTES"],
      [seconds, "SECONDS"]
    ];

    display.innerHTML = parts.map(([value, label]) => `
      <div class="ace-count-unit">
        <strong>${String(value).padStart(2, "0")}</strong>
        <small>${label}</small>
      </div>
    `).join("");
  }

  tick();
  if (Date.now() < target) {
    seasonCountdownInterval = setInterval(tick, 1000);
  }
}




function updateSeasonCountdown() {
  const display = $("seasonCountdown");

  if (seasonCountdownInterval) {
    clearInterval(seasonCountdownInterval);
    seasonCountdownInterval = null;
  }

  if (!display) return;

  // December 16, 2026 at 4:00 PM in the Philippines (UTC+8).
  const target = Date.UTC(2026, 11, 16, 8, 0, 0);

  function tick() {
    const remaining = target - Date.now();

    if (remaining <= 0) {
      display.innerHTML = '<div class="ace-season-ended">NEW SEASON BEGUN</div>';
      if (seasonCountdownInterval) {
        clearInterval(seasonCountdownInterval);
        seasonCountdownInterval = null;
      }
      return;
    }

    const totalSeconds = Math.floor(remaining / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const parts = [
      [days, "DAYS"],
      [hours, "HOURS"],
      [minutes, "MINUTES"],
      [seconds, "SECONDS"]
    ];

    display.innerHTML = parts.map(([value, label]) => `
      <div class="ace-count-unit">
        <strong>${String(value).padStart(2, "0")}</strong>
        <small>${label}</small>
      </div>
    `).join("");
  }

  tick();
  if (Date.now() < target) {
    seasonCountdownInterval = setInterval(tick, 1000);
  }
}

function renderPage(page) {
  document.body.dataset.activePage = page;
  document.querySelectorAll(".tab").forEach(tab => {
    tab.classList.toggle("active", tab.dataset.page === page);
  });

  const pages = {
    dashboard: `
      <section class="glass content-card">
        <p class="eyebrow">COMMAND CENTER</p>
        <h2>THE EMPIRE <span>OVERVIEW</span></h2>
        <p class="muted">One team. One objective. Consistent improvement.</p>
        <div class="dashboard-grid">
          <article class="glass mini-card"><small>SQUAD MEMBERS</small><h3>05</h3><p>Five core roles</p></article>
          <article class="glass mini-card"><small>TEAM IDENTITY</small><h3>ACE</h3><p>Rise above</p></article>
          <article class="glass mini-card"><small>MAIN PRIORITY</small><h3>OBJECTIVES</h3><p>Play as one</p></article>
        </div>
      </section>
      <section class="glass content-card ace-season-card">
        <p class="eyebrow">THE NEXT ERA</p>
        <h2>SEASON <span>COUNTDOWN</span></h2>
        <p class="muted">A new chapter of ASCENDANT EMPIRE is approaching.</p>
        <div id="seasonCountdown" class="ace-countdown" aria-live="polite">
          <span>LOADING COUNTDOWN...</span>
        </div>
        <p class="ace-season-target">DECEMBER 16, 2026 · 4:00 PM · PHILIPPINE TIME</p>
      </section>
      <section class="glass content-card ace-season-card">
        <p class="eyebrow">THE NEXT ERA</p>
        <h2>SEASON <span>COUNTDOWN</span></h2>
        <p class="muted">A new chapter of ASCENDANT EMPIRE is approaching.</p>
        <div id="seasonCountdown" class="ace-countdown" aria-live="polite">
          <span>LOADING COUNTDOWN...</span>
        </div>
        <p class="ace-season-target">DECEMBER 16, 2026 · 4:00 PM · PHILIPPINE TIME</p>
      </section>
      <section class="glass content-card">
        <p class="eyebrow">CURRENT MEMBER</p>
        <h2>${escapeHTML(currentMember.name)}</h2>
        <p class="muted">${escapeHTML(currentMember.role)}</p>
        <p>Communicate clearly, respect every role, and make decisions together.</p>
      </section>
    `,

    shotcalls: `
      <section class="glass content-card">
        <p class="eyebrow">TEAM COMMUNICATION</p>
        <h2>TACTICAL <span>SHOTCALLS</span></h2>
        <p class="muted">Pumili ng call para kopyahin at ipadala sa squad chat.</p>
        <input id="shotSearch" placeholder="Search shotcalls...">
        <div class="shotcall-grid" id="shotcallGrid">
          ${shotcalls.map(([name, desc]) => `
            <button class="glass call-card" data-call="${escapeHTML(name)}">
              <strong>${escapeHTML(name)}</strong>
              <small>${escapeHTML(desc)}</small>
            </button>
          `).join("")}
        </div>
        <p id="copyStatus" class="muted" aria-live="polite"></p>
      </section>
    `,

    gameplay: `
      <section class="glass content-card">
        <p class="eyebrow">MATCH STRATEGY</p>
        <h2>EARLY GAME <span>GAME PLAN</span></h2>
        <div class="plan-list">
          <article><small>PHASE 01</small><h3>0–1 MINUTE · SETUP</h3><p>Ayusin ang lanes, vision at initial jungle rotations. Iwasan ang unnecessary trades.</p></article>
          <article><small>PHASE 02</small><h3>1–3 MINUTES · PRESSURE</h3><p>Mag-coordinate ng rotations. Tulungan ang lane na may magandang opportunity.</p></article>
          <article><small>PHASE 03</small><h3>3–5 MINUTES · OBJECTIVES</h3><p>Maghanda sa Turtle at piliin ang laban batay sa positioning at resources ng team.</p></article>
          <article><small>TEAM RULE</small><h3>PLAY TOGETHER</h3><p>Huwag mag-solo engage kung hindi kayang sumunod ng teammates.</p></article>
        </div>
      </section>
    `,

    roles: `
      <section class="glass content-card">
        <p class="eyebrow">RESPONSIBILITIES</p>
        <h2>ROLE <span>GUIDE</span></h2>
        <div class="role-list">
          ${roleGuides.map(([role, name, desc]) => `
            <article class="glass role-card">
              <small>${escapeHTML(role)}</small>
              <h3>${escapeHTML(name)}</h3>
              <p>${escapeHTML(desc)}</p>
            </article>
          `).join("")}
        </div>
      </section>
    `,

    training: `
      <section class="glass content-card">
        <p class="eyebrow">SQUAD DEVELOPMENT</p>
        <h2>TRAINING <span>CHECKLIST</span></h2>
        <p class="muted">Markahan ang natapos. Naka-save ito sa device na ginagamit mo.</p>
        <div class="training-list">
          ${trainingTasks.map((task, index) => `
            <label class="training-item">
              <input type="checkbox" data-training="${index}">
              <span>${escapeHTML(task)}</span>
            </label>
          `).join("")}
        </div>
        <p id="trainingProgress" class="muted"></p>
        <button class="btn quiet" id="resetTraining">RESET CHECKLIST</button>
      </section>
    `,

    achievements: `
      <section class="glass content-card achievement-page">
        <p class="eyebrow">BEYOND THE BATTLEFIELD</p>
        <h2>SCHOOL <span>ACHIEVEMENTS</span></h2>
        <p class="muted">Celebrating excellence, dedication, and achievements beyond esports.</p>

        <article class="glass achievement-card">
          <div class="achievement-emblem">★</div>
          <p class="achievement-label">ACADEMIC RECOGNITION</p>
          <h2>WITH <span>HIGH HONORS</span></h2>
          <div class="achievement-divider"></div>
          <p class="achievement-player">ZxRuthless</p>
          <h3>Joseph P. Solo Jr.</h3>
          <span class="achievement-badge">WITH HIGH HONORS</span>
          <p class="achievement-description">
            Recognized for academic excellence and dedication.
          </p>
        </article>

        <article class="glass achievement-card">
          <div class="achievement-emblem">★</div>
          <p class="achievement-label">ACADEMIC RECOGNITION</p>
          <h2>SCIENCE <span>91</span></h2>
          <div class="achievement-divider"></div>
          <p class="achievement-player">Crissss</p>
          <h3>Cris Lorence M. Neñez</h3>
          <span class="achievement-badge">SCIENCE • GRADE 91</span>
          <p class="achievement-description">
            Recognized for academic excellence and dedication.
          </p>
        </article>

        <p class="achievement-footer">EXCELLENCE HAS NO BOUNDARIES. RISE ABOVE.</p>
      </section>
    `,


    stats: `
      <section class="glass content-card ace-upgrade">
        <p class="eyebrow">PERFORMANCE TRACKER</p>
        <h2>SQUAD <span>STATISTICS</span></h2>
        <p class="muted">Personal match records for ${escapeHTML(currentMember.name)}. Saved on this device.</p>
        <div class="ace-stat-grid">
          ${["wins","losses","mvp"].map(k => `
            <article class="glass ace-stat-card">
              <small>${k.toUpperCase()}</small>
              <strong id="stat-${k}">0</strong>
              <div class="ace-actions">
                <button class="btn quiet" data-stat="${k}" data-delta="-1">−</button>
                <button class="btn goldbtn" data-stat="${k}" data-delta="1">+</button>
              </div>
            </article>
          `).join("")}
          <article class="glass ace-stat-card">
            <small>WIN RATE</small>
            <strong id="stat-rate">0%</strong>
            <p class="muted">Based on recorded wins and losses</p>
          </article>
        </div>
        <button class="btn quiet" id="resetStats">RESET MY STATS</button>
      </section>
    `,

    schedule: `
      <section class="glass content-card ace-upgrade">
        <p class="eyebrow">TEAM OPERATIONS</p>
        <h2>MATCH <span>SCHEDULE</span></h2>
        <p class="muted">${isCrissssAdmin ? "Admin access: manage squad events." : "View-only squad event schedule."}</p>
        ${isCrissssAdmin ? `<form id="scheduleForm" class="ace-form">
          <input id="eventTitle" maxlength="70" placeholder="Event or match title" required>
          <div class="ace-form-grid">
            <input id="eventDate" type="date" required>
            <input id="eventTime" type="time" required>
          </div>
          <input id="eventDetails" maxlength="180" placeholder="Details (optional)">
          <button class="btn goldbtn" type="submit">ADD TO SCHEDULE +</button>
        </form>` : ""}
        <div id="scheduleList" class="ace-saved-list"></div>
      </section>
    `,

    announcements: `
      <section class="glass content-card ace-upgrade">
        <p class="eyebrow">ACE BULLETIN</p>
        <h2>SQUAD <span>ANNOUNCEMENTS</span></h2>
        <p class="muted">${isCrissssAdmin ? "Admin access: publish squad announcements." : "Squad announcements — view only."}</p>
        ${isCrissssAdmin ? `<form id="announcementForm" class="ace-form">
          <textarea id="announcementText" maxlength="500" rows="4" placeholder="Write a squad announcement..." required></textarea>
          <button class="btn goldbtn" type="submit">PUBLISH ANNOUNCEMENT +</button>
        </form>` : ""}
        <div id="announcementList" class="ace-saved-list"></div>
      </section>
    `,

    squad: `
      <section class="glass content-card">
        <p class="eyebrow">THE FIVE PILLARS</p>
        <h2>ACE <span>SQUAD</span></h2>
        <div class="role-list">
          ${roleGuides.map(([role, name, desc]) => `
            <article class="glass role-card">
              <small>${escapeHTML(role)}</small>
              <h3>${escapeHTML(name)}</h3>
              <p>${escapeHTML(desc)}</p>
            </article>
          `).join("")}
        </div>
        <p class="motto">ONE TEAM. ONE EMPIRE.</p>
      </section>
    `
  };

  pageContent.innerHTML = pages[page] || pages.dashboard;

      // ACE_MOVE_SEASON_TIMER_TO_TOP
      if (page === "dashboard") {
        const timerSection = [...pageContent.querySelectorAll("section")]
          .find(section =>
            /SEASON COUNTDOWN|NEW SEASON BEGUN/i.test(section.textContent)
          );

        if (timerSection) {
          pageContent.prepend(timerSection);
        }
      }

  setupPage(page);
  updateSeasonCountdown();
  updateSeasonCountdown();
  paintAnnouncementBanner();
}

function setupPage(page) {
  if (page === "shotcalls") {
    const search = $("shotSearch");
    const grid = $("shotcallGrid");

    search.addEventListener("input", () => {
      const query = search.value.toLowerCase();

      grid.querySelectorAll(".call-card").forEach(card => {
        card.classList.toggle(
          "hidden",
          !card.textContent.toLowerCase().includes(query)
        );
      });
    });

    grid.addEventListener("click", async event => {
      const button = event.target.closest("[data-call]");
      if (!button) return;

      const text = button.dataset.call;

      try {
        await navigator.clipboard.writeText(text);
        $("copyStatus").textContent = text + " copied!";
      } catch {
        $("copyStatus").textContent = "Copy unavailable. Call: " + text;
      }
    });
  }

  if (page === "training") {
    const storageKey = "ace-training-" + currentMember.name.toLowerCase();
    let saved = {};

    try {
      saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
    } catch {
      saved = {};
    }

    const boxes = [...pageContent.querySelectorAll("[data-training]")];

    function updateProgress() {
      const completed = boxes.filter(box => box.checked).length;
      $("trainingProgress").textContent =
        `Progress: ${completed}/${boxes.length} completed`;
    }

    boxes.forEach(box => {
      box.checked = Boolean(saved[box.dataset.training]);

      box.addEventListener("change", () => {
        saved[box.dataset.training] = box.checked;
        localStorage.setItem(storageKey, JSON.stringify(saved));
        updateProgress();
      });
    });

    $("resetTraining").addEventListener("click", () => {
      saved = {};
      localStorage.removeItem(storageKey);
      boxes.forEach(box => box.checked = false);
      updateProgress();
    });

    updateProgress();
  }

  if (page === "stats") {
    const key = "ace-stats-" + currentMember.name.toLowerCase();
    const read = () => {
      try { return JSON.parse(localStorage.getItem(key) || '{"wins":0,"losses":0,"mvp":0}'); }
      catch { return {wins:0,losses:0,mvp:0}; }
    };
    let data = read();

    function paint() {
      ["wins","losses","mvp"].forEach(k => {
        $( "stat-" + k ).textContent = Number(data[k]) || 0;
      });
      const total = (Number(data.wins)||0) + (Number(data.losses)||0);
      $("stat-rate").textContent = total
        ? Math.round((Number(data.wins)||0) / total * 100) + "%"
        : "0%";
      localStorage.setItem(key, JSON.stringify(data));
    }

    pageContent.querySelectorAll("[data-stat]").forEach(button => {
      button.addEventListener("click", () => {
        const k = button.dataset.stat;
        data[k] = Math.max(0, (Number(data[k]) || 0) + Number(button.dataset.delta));
        paint();
      });
    });
    $("resetStats").addEventListener("click", () => {
      data = {wins:0,losses:0,mvp:0};
      paint();
    });
    paint();
  }

  if (page === "schedule") {
    const key = "ace-schedule";
    const read = () => {
      try { return JSON.parse(localStorage.getItem(key) || "[]"); }
      catch { return []; }
    };
    let events = read();
    const list = $("scheduleList");

    function paint() {
      events.sort((a,b) => (a.date+a.time).localeCompare(b.date+b.time));
      list.innerHTML = events.length ? events.map((item,index) => `
        <article class="glass ace-saved-item">
          <div>
            <small>${escapeHTML(item.date)} · ${escapeHTML(item.time)}</small>
            <h3>${escapeHTML(item.title)}</h3>
            <p>${escapeHTML(item.details || "ACE squad event")}</p>
          </div>
          ${isCrissssAdmin ? `<button class="btn quiet" data-remove-event="${index}">REMOVE</button>` : ""}
        </article>
      `).join("") : '<p class="muted">No events scheduled yet.</p>';
      localStorage.setItem(key, JSON.stringify(events));
    }

    if (isCrissssAdmin) $("scheduleForm").addEventListener("submit", event => {
      event.preventDefault();
      const title = $("eventTitle").value.trim();
      const date = $("eventDate").value;
      const time = $("eventTime").value;
      if (!title || !date || !time) return;
      events.push({title,date,time,details:$("eventDetails").value.trim()});
      event.target.reset();
      paint();
    });

    if (isCrissssAdmin) list.addEventListener("click", event => {
      const button = event.target.closest("[data-remove-event]");
      if (!button) return;
      events.splice(Number(button.dataset.removeEvent),1);
      paint();
    });
    paint();
  }

  if (page === "announcements") {
    const key = "ace-announcements";
    const read = () => {
      try { return JSON.parse(localStorage.getItem(key) || "[]"); }
      catch { return []; }
    };
    let posts = read();
    const list = $("announcementList");

    function paint() {
      list.innerHTML = posts.length ? posts.map((post,index) => `
        <article class="glass ace-saved-item">
          <div>
            <small>${escapeHTML(post.author)} · ${escapeHTML(post.date)}</small>
            <p class="ace-post-text">${escapeHTML(post.text)}</p>
          </div>
          ${isCrissssAdmin ? `<button class="btn quiet" data-remove-post="${index}">REMOVE</button>` : ""}
        </article>
      `).join("") : '<p class="muted">No announcements yet.</p>';
      localStorage.setItem(key, JSON.stringify(posts));
    }

    if (isCrissssAdmin) $("announcementForm").addEventListener("submit", event => {
      event.preventDefault();
      const text = $("announcementText").value.trim();
      if (!text) return;
      posts.unshift({
        text,
        author:currentMember.name,
        date:new Date().toLocaleString()
      });
      event.target.reset();
      paint();
    });

    if (isCrissssAdmin) list.addEventListener("click", event => {
      const button = event.target.closest("[data-remove-post]");
      if (!button) return;
      posts.splice(Number(button.dataset.removePost),1);
      paint();
    });
    paint();
  }

}

enterBtn.addEventListener("click", openLogin);
loginBtn.addEventListener("click", authorize);
backBtn.addEventListener("click", () => show(home));
logoutBtn.addEventListener("click", logout);

memberName.addEventListener("keydown", event => {
  if (event.key === "Enter") authorize();
});

document.querySelector(".tabs").addEventListener("click", event => {
  const tab = event.target.closest("[data-page]");
  if (!tab || !currentMember) return;
  renderPage(tab.dataset.page);
});

$("year").textContent = new Date().getFullYear();
show(home);
