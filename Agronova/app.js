/* =============================================
   AGRONOVA — app.js
   ============================================= */

// ---- STATE ----
const state = {
  cultivos: [
    { id: 1, nombre: "Maíz",   area: 1,   siembra: "12/03/2025", estado: "Saludable", emoji: "🌽" },
    { id: 2, nombre: "Tomate", area: 1.5, siembra: "22/02/2026", estado: "Atención",  emoji: "🍅" },
    { id: 3, nombre: "Lechuga",area: 0.5, siembra: "05/05/2026", estado: "Saludable", emoji: "🥬" },
  ],
  actividades: [
    { id: 1, nombre: "Riego de maiz",      tipo: "Riego",     fecha: "5 Mayo 2026 - 7:00 am",  emoji: "💧", tipoKey: "riego" },
    { id: 2, nombre: "Control de plagas",  tipo: "Plagicida", fecha: "22 Mayo 2026 - 9:00 am", emoji: "🐛", tipoKey: "plagicida" },
    { id: 3, nombre: "Poda de lechuga",    tipo: "Podar",     fecha: "8 Mayo 2026 - 2:00 pm",  emoji: "✂️", tipoKey: "podar" },
  ],
  recomendaciones: [
    { id: 1, titulo: "Riego",         desc: "Se recomienda regar el maiz en la mañana para evitar evaporación",              tipo: "Riego",         tipoKey: "riego",         emoji: "💧" },
    { id: 2, titulo: "Fertilización", desc: "Fertiliza los tomates en los proximos dos dias para mejores resultados",         tipo: "Fertilización", tipoKey: "fertilizacion", emoji: "🌿" },
    { id: 3, titulo: "Plagas",        desc: "Revisa tus cultivos de lechuga, hay riesgo de pulgones",                         tipo: "Plagas",        tipoKey: "plagas",        emoji: "🐞" },
  ],
  alertas: [
    { id: 1, titulo: "Riesgo de lluvia intensa", desc: "Se esperan lluvias fuertes las proximas 24 horas", fecha: "5 Mayo 2026 - 7:00 am",  tipo: "red",    emoji: "⚠️" },
    { id: 2, titulo: "Plaga detectada",          desc: "Hay un aumento de plagas en tu zona",              fecha: "22 Mayo 2026 - 8:00 am", tipo: "orange", emoji: "🪲" },
    { id: 3, titulo: "Tarea pendiente",          desc: "Tienes dos actividades pendientes para hoy",       fecha: "5 Mayo 2026 - 7:00 am",  tipo: "blue",   emoji: "⏰" },
  ],
};

// ---- TIPO CONFIG ----
const tipoConfig = {
  riego:         { badgeClass: "badge-blue",   bg: "var(--blue-bg)" },
  plagicida:     { badgeClass: "badge-orange", bg: "var(--orange-bg)" },
  podar:         { badgeClass: "badge-purple", bg: "var(--purple-bg)" },
  fertilizar:    { badgeClass: "badge-green",  bg: "var(--green-bg)" },
  fertilizacion: { badgeClass: "badge-green",  bg: "var(--green-bg)" },
  plagas:        { badgeClass: "badge-orange", bg: "var(--orange-bg)" },
};

const estadoConfig = {
  "Saludable": "badge-green",
  "Atención":  "badge-orange",
  "Crítico":   "badge-red",
};

const cultivoEmojis = {
  maíz: "🌽", maiz: "🌽", tomate: "🍅", lechuga: "🥬",
  papa: "🥔", cebolla: "🧅", zanahoria: "🥕", fresa: "🍓",
  café: "☕", cafe: "☕", aguacate: "🥑",
};

function getCultivoEmoji(nombre) {
  return cultivoEmojis[nombre.toLowerCase()] || "🌱";
}

function getTipoKey(tipo) {
  return tipo.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

// ---- LOGIN ----
document.getElementById("btn-login").addEventListener("click", () => {
  const email = document.getElementById("login-email").value.trim();
  const pass  = document.getElementById("login-pass").value;
  if (!email || !pass) {
    alert("Por favor ingresa tu correo y contraseña.");
    return;
  }
  document.getElementById("screen-login").classList.remove("active");
  const app = document.getElementById("screen-app");
  app.classList.add("active");
  renderAll();
});

document.getElementById("toggle-pass").addEventListener("click", () => {
  const inp = document.getElementById("login-pass");
  inp.type = inp.type === "password" ? "text" : "password";
});

// También permitir Enter en inputs de login
["login-email","login-pass"].forEach(id => {
  document.getElementById(id).addEventListener("keydown", e => {
    if (e.key === "Enter") document.getElementById("btn-login").click();
  });
});

// ---- LOGOUT ----
document.getElementById("btn-logout").addEventListener("click", () => {
  document.getElementById("screen-app").classList.remove("active");
  document.getElementById("screen-login").classList.add("active");
  document.getElementById("login-email").value = "";
  document.getElementById("login-pass").value = "";
});

// ---- NAVIGATION ----
function navigate(pageId) {
  // Pages
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  const target = document.getElementById("page-" + pageId);
  if (target) target.classList.add("active");

  // Nav items
  document.querySelectorAll(".nav-item").forEach(n => {
    n.classList.toggle("active", n.dataset.page === pageId);
  });

  // Close sidebar on mobile
  if (window.innerWidth <= 900) {
    document.getElementById("sidebar").classList.remove("open");
  }
}

document.querySelectorAll(".nav-item").forEach(item => {
  item.addEventListener("click", () => navigate(item.dataset.page));
});

// Stat cards & buttons with data-nav
document.addEventListener("click", e => {
  const el = e.target.closest("[data-nav]");
  if (el) navigate(el.dataset.nav);
});

// ---- MOBILE MENU ----
document.getElementById("menu-toggle").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});

// Close sidebar clicking outside
document.addEventListener("click", e => {
  const sidebar = document.getElementById("sidebar");
  const toggle  = document.getElementById("menu-toggle");
  if (window.innerWidth <= 900 && sidebar.classList.contains("open") &&
      !sidebar.contains(e.target) && e.target !== toggle) {
    sidebar.classList.remove("open");
  }
});

// ---- RENDER FUNCTIONS ----

function renderAll() {
  renderCultivosMini();
  renderCultivos();
  renderActividades();
  renderRecomendaciones();
  renderAlertas();
  updateStats();
}

function updateStats() {
  document.getElementById("stat-cultivos").textContent    = state.cultivos.length;
  document.getElementById("stat-actividades").textContent = state.actividades.length;
  document.getElementById("perfil-cultivos").textContent  = state.cultivos.length;
}

// Inicio mini cultivos
function renderCultivosMini() {
  const container = document.getElementById("cultivos-mini");
  container.innerHTML = state.cultivos.map(c => `
    <div class="cultivo-mini">
      <span class="emoji">${c.emoji}</span>
      <div>
        <div class="name">${c.nombre}</div>
        <div class="area">Área: ${c.area} h</div>
      </div>
    </div>
  `).join("");
}

// Cultivos page
function renderCultivos() {
  const container = document.getElementById("list-cultivos");
  container.innerHTML = state.cultivos.map(c => `
    <div class="list-item">
      <div class="list-item-icon" style="font-size:52px; width:70px; height:70px; background:transparent;">${c.emoji}</div>
      <div class="list-item-body">
        <div class="list-item-title">${c.nombre}</div>
        <div class="list-item-sub">Área: ${c.area} h</div>
        <div class="list-item-sub">Fecha de siembra: ${c.siembra}</div>
      </div>
      <span class="badge ${estadoConfig[c.estado] || 'badge-green'}">${c.estado}</span>
      <button class="btn-delete" data-id="${c.id}" style="background:none;border:none;cursor:pointer;font-size:18px;color:var(--text-muted);margin-left:6px;" title="Eliminar">🗑️</button>
    </div>
  `).join("");

  // Delete buttons
  container.querySelectorAll(".btn-delete").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id);
      state.cultivos = state.cultivos.filter(c => c.id !== id);
      renderCultivos();
      renderCultivosMini();
      updateStats();
    });
  });
}

// Actividades page
function renderActividades() {
  const container = document.getElementById("list-actividades");
  container.innerHTML = state.actividades.map(a => {
    const cfg = tipoConfig[a.tipoKey] || { badgeClass: "badge-green", bg: "var(--green-bg)" };
    return `
      <div class="list-item">
        <div class="list-item-icon" style="background:${cfg.bg}">${a.emoji}</div>
        <div class="list-item-body">
          <div class="list-item-title">${a.nombre}</div>
          <div class="list-item-sub">${a.fecha}</div>
        </div>
        <span class="badge ${cfg.badgeClass}">${a.tipo}</span>
        <button class="btn-delete-act" data-id="${a.id}" style="background:none;border:none;cursor:pointer;font-size:18px;color:var(--text-muted);margin-left:6px;" title="Eliminar">🗑️</button>
      </div>
    `;
  }).join("");

  container.querySelectorAll(".btn-delete-act").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id);
      state.actividades = state.actividades.filter(a => a.id !== id);
      renderActividades();
      updateStats();
    });
  });
}

// Recomendaciones page
function renderRecomendaciones() {
  const container = document.getElementById("list-recomendaciones");
  container.innerHTML = state.recomendaciones.map(r => {
    const cfg = tipoConfig[r.tipoKey] || { badgeClass: "badge-green", bg: "var(--green-bg)" };
    return `
      <div class="list-item">
        <div class="list-item-icon" style="background:${cfg.bg}">${r.emoji}</div>
        <div class="list-item-body">
          <div class="list-item-title">${r.titulo}</div>
          <div class="list-item-sub">${r.desc}</div>
        </div>
        <span class="badge ${cfg.badgeClass}">${r.tipo}</span>
      </div>
    `;
  }).join("");
}

// Alertas page
function renderAlertas() {
  const container = document.getElementById("list-alertas");
  const bgMap = {
    red:    "var(--red-bg)",
    orange: "var(--orange-bg)",
    blue:   "var(--blue-bg)",
  };
  const colorMap = {
    red:    "var(--red)",
    orange: "var(--orange)",
    blue:   "var(--blue)",
  };
  container.innerHTML = state.alertas.map(a => `
    <div class="alert-item" style="background:${bgMap[a.tipo] || 'var(--gray-bg)'}">
      <span class="alert-item-icon">${a.emoji}</span>
      <div>
        <div class="alert-item-title">${a.titulo}</div>
        <div class="alert-item-desc">${a.desc}</div>
        <div class="alert-item-date" style="color:${colorMap[a.tipo] || 'var(--text-muted)'}">${a.fecha}</div>
      </div>
    </div>
  `).join("");
}

// ---- ADD CULTIVO ----
const formCultivo   = document.getElementById("form-cultivo");
const btnAddCultivo = document.getElementById("btn-add-cultivo");
const btnSaveCultivo   = document.getElementById("btn-save-cultivo");
const btnCancelCultivo = document.getElementById("btn-cancel-cultivo");

btnAddCultivo.addEventListener("click", () => {
  formCultivo.classList.toggle("hidden");
  if (!formCultivo.classList.contains("hidden")) {
    document.getElementById("c-nombre").focus();
  }
});

btnCancelCultivo.addEventListener("click", () => {
  formCultivo.classList.add("hidden");
  clearCultivoForm();
});

btnSaveCultivo.addEventListener("click", () => {
  const nombre  = document.getElementById("c-nombre").value.trim();
  const area    = parseFloat(document.getElementById("c-area").value);
  const siembra = document.getElementById("c-siembra").value.trim();
  const estado  = document.getElementById("c-estado").value;

  if (!nombre)           { alert("Por favor ingresa el nombre del cultivo."); return; }
  if (isNaN(area) || area <= 0) { alert("Por favor ingresa un área válida."); return; }
  if (!siembra)          { alert("Por favor ingresa la fecha de siembra."); return; }

  state.cultivos.push({
    id: Date.now(),
    nombre, area, siembra, estado,
    emoji: getCultivoEmoji(nombre),
  });

  renderCultivos();
  renderCultivosMini();
  updateStats();
  formCultivo.classList.add("hidden");
  clearCultivoForm();
});

function clearCultivoForm() {
  document.getElementById("c-nombre").value  = "";
  document.getElementById("c-area").value    = "";
  document.getElementById("c-siembra").value = "";
  document.getElementById("c-estado").value  = "Saludable";
}

// ---- ADD ACTIVIDAD ----
const formActividad    = document.getElementById("form-actividad");
const btnAddActividad  = document.getElementById("btn-add-actividad");
const btnSaveActividad    = document.getElementById("btn-save-actividad");
const btnCancelActividad  = document.getElementById("btn-cancel-actividad");

const actividadEmojis = {
  riego: "💧", plagicida: "🐛", podar: "✂️", fertilizar: "🌿",
};

btnAddActividad.addEventListener("click", () => {
  formActividad.classList.toggle("hidden");
  if (!formActividad.classList.contains("hidden")) {
    document.getElementById("a-nombre").focus();
  }
});

btnCancelActividad.addEventListener("click", () => {
  formActividad.classList.add("hidden");
  clearActividadForm();
});

btnSaveActividad.addEventListener("click", () => {
  const nombre = document.getElementById("a-nombre").value.trim();
  const tipo   = document.getElementById("a-tipo").value;
  const fecha  = document.getElementById("a-fecha").value.trim();

  if (!nombre) { alert("Por favor ingresa el nombre de la actividad."); return; }
  if (!fecha)  { alert("Por favor ingresa la fecha."); return; }

  const tipoKey = getTipoKey(tipo);

  state.actividades.push({
    id: Date.now(),
    nombre, tipo, fecha,
    tipoKey,
    emoji: actividadEmojis[tipoKey] || "📌",
  });

  renderActividades();
  updateStats();
  formActividad.classList.add("hidden");
  clearActividadForm();
});

function clearActividadForm() {
  document.getElementById("a-nombre").value = "";
  document.getElementById("a-tipo").value   = "Riego";
  document.getElementById("a-fecha").value  = "";
}

// ---- NOTIFICACIONES BELL ----
document.getElementById("notif-bell").addEventListener("click", () => {
  navigate("alertas");
});