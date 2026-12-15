const members = {
  "jmtzy": { name: "JMTzy", role: "EXP LANE" },
  "crissss": { name: "Crissss", role: "JUNGLE" },
  "merryqt": { name: "Merryqt", role: "MID LANE" },
  "zxruthless": { name: "ZxRuthless", role: "ROAM" },
  "vhintzy_offial": { name: "VhinTzy_Offial", role: "GOLD LANE" }
};

const pages = {
  dashboard: `
    <h3>COMMAND CENTER</h3>
    <p>Welcome to the ASCENDANT EMPIRE member dashboard.</p>
    <div class="info-grid">
      <div class="info-box"><small>SQUAD</small><h4>ASCENDANT EMPIRE</h4></div>
      <div class="info-box"><small>TEAM STYLE</small><h4>AGGRESSIVE EARLY GAME</h4></div>
      <div class="info-box"><small>MAIN OBJECTIVE</small><h4>CONTROL THE FIRST 5 MINUTES</h4></div>
    </div>
    <p><strong>TEAM CODE:</strong> We don't play as five individuals. We fight as one empire.</p>
  `,
  shotcalls: `
    <h3>SHOTCALL DICTIONARY</h3>
    <div class="info-grid">
      ${[
        ["GROUP UP","Magsama-sama."],["ROTATE","Lumipat ng lane o lokasyon."],
        ["COLLAPSE","Sabay-sabay atakihin ang target."],["RETREAT","Umatras."],
        ["DISENGAGE","Itigil ang laban at lumayo."],["INITIATE","Simulan ang team fight."],
        ["CONTEST","Labanan ang objective."],["SECURE","Siguraduhing makuha ang objective."],
        ["RESET","Bumalik, mag-heal, at bumili."],["FREE HIT","Umatake mula sa ligtas na posisyon."],
        ["PICK OFF","Unahin ang hiwalay na kalaban."],["SPLIT PUSH","Mag-pressure sa magkahiwalay na lane."],
        ["PEEL","Protektahan ang damage dealer."],["CHECK BUSH","Suriin ang damuhan."],
        ["DON'T FORCE","Huwag piliting makipaglaban."]
      ].map(([a,b]) => `<div class="info-box"><h4>${a}</h4><p>${b}</p></div>`).join("")}
    </div>
  `,
  gameplay: `
    <h3>GAMEPLAY ACADEMY</h3>
    <div class="info-grid">
      <div class="info-box"><small>0–5 MINUTES</small><h4>EARLY GAME</h4><p>Unahin ang lane control, safe rotations, vision, at coordinated objective setup.</p></div>
      <div class="info-box"><small>5–12 MINUTES</small><h4>MID GAME</h4><p>Maglaro bilang grupo, kontrolin ang mapa, at pumili ng team fights na may malinaw na advantage.</p></div>
      <div class="info-box"><small>12+ MINUTES</small><h4>LATE GAME</h4><p>Mag-ingat sa positioning. Maghintay ng tamang pagkakataon at mag-coordinate bago kumuha ng Lord.</p></div>
    </div>
    <p><strong>REMINDER:</strong> Objectives and teamwork come before unnecessary fights.</p>
  `,
  roles: `
    <h3>ROLE GUIDE</h3>
    <ul>
      <li><strong>EXP — JMTzy:</strong> Lane pressure, frontline support, at tamang timing sa team fight.</li>
      <li><strong>JUNGLE — Crissss:</strong> Objective control, farming efficiency, at coordinated ganks.</li>
      <li><strong>MID — Merryqt:</strong> Wave clear, rotations, at team fight support.</li>
      <li><strong>ROAM — ZxRuthless:</strong> Vision, protection, initiation, at shotcall support.</li>
      <li><strong>GOLD — VhinTzy_Offial:</strong> Safe farming, positioning, at consistent damage sa team fights.</li>
    </ul>
  `,
  training: `
    <h3>TEAM TRAINING</h3>
    <p>Practice these habits during team games:</p>
    <ul>
      <li>Magbigay ng malinaw at maikling callouts.</li>
      <li>Iwasan ang sabay-sabay na magkakaibang shotcall.</li>
      <li>Pag-usapan ang objective bago ito magsimula.</li>
      <li>Pagkatapos ng match, tukuyin ang isang bagay na puwedeng pagbutihin.</li>
      <li>Panatilihin ang respeto kahit may pagkakamali.</li>
    </ul>
  `,
  squad: `
    <h3>THE EMPIRE ROSTER</h3>
    <div class="info-grid">
      ${Object.values(members).map(m => `<div class="info-box"><small>${m.role}</small><h4>${m.name}</h4></div>`).join("")}
    </div>
    <p><strong>OUR MOTTO:</strong> RISE ABOVE. RULE THE GAME.</p>
    <p><strong>OUR CODE:</strong> Respect. Discipline. Loyalty. Teamwork. Consistency.</p>
  `
};

const home = document.getElementById("home");
const login = document.getElementById("login");
const portal = document.getElementById("portal");
const logoutBtn = document.getElementById("logoutBtn");
const nameInput = document.getElementById("memberName");
const loginError = document.getElementById("loginError");

function show(section) {
  [home, login, portal].forEach(el => el.classList.add("hidden"));
  section.classList.remove("hidden");
}

function openTab(tabName) {
  document.getElementById("tabContent").innerHTML = pages[tabName] || pages.dashboard;
  document.querySelectorAll(".tab").forEach(tab => {
    tab.classList.toggle("active", tab.dataset.tab === tabName);
  });
}

function enterPortal(member) {
  document.getElementById("welcomeName").textContent = member.name;
  document.getElementById("welcomeRole").textContent = member.role;
  show(portal);
  logoutBtn.classList.remove("hidden");
  openTab("dashboard");
}

document.getElementById("enterBtn").addEventListener("click", () => {
  show(login);
  nameInput.focus();
});

document.getElementById("backBtn").addEventListener("click", () => show(home));

document.getElementById("loginBtn").addEventListener("click", () => {
  const entered = nameInput.value.trim().toLowerCase();
  const member = members[entered];

  if (!member) {
    loginError.textContent = "Access denied. Member name not recognized.";
    return;
  }

  loginError.textContent = "";
  nameInput.value = "";
  enterPortal(member);
});

nameInput.addEventListener("keydown", event => {
  if (event.key === "Enter") document.getElementById("loginBtn").click();
});

document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => openTab(tab.dataset.tab));
});

logoutBtn.addEventListener("click", () => {
  logoutBtn.classList.add("hidden");
  show(home);
});

show(home);
