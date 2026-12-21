import { initConversor } from "./converter.js";
import { copiarTexto } from "./formatters.js";
import { initHistorico } from "./history.js";
import { initIntervalo } from "./interval.js";
import { initSoma } from "./sum-sub.js";

const THEME_KEY = "calc_horas_theme_v1";
const INSTALL_DISMISSED_KEY = "calc_horas_install_dismissed_v1";

function lerTemaSalvo() {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch {
    return null;
  }
}
function salvarTema(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignora bloqueio de storage em contextos restritos
  }
}

function aplicarTema(theme) {
  const temaValido = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", temaValido);

  const iconEl = document.getElementById("theme-icon");
  const labelEl = document.getElementById("theme-label");
  const isDark = temaValido === "dark";

  if (iconEl) iconEl.innerText = isDark ? "☀️" : "🌙";
  if (labelEl) labelEl.innerText = isDark ? "Modo claro" : "Modo escuro";

  salvarTema(temaValido);
}

function alternarTema() {
  const atual = document.documentElement.getAttribute("data-theme") || "light";
  aplicarTema(atual === "dark" ? "light" : "dark");
}

function inicializarTema() {
  const salvo = lerTemaSalvo();
  if (salvo === "dark" || salvo === "light") {
    aplicarTema(salvo);
  } else {
    const prefereEscuro =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    aplicarTema(prefereEscuro ? "dark" : "light");
  }

  const btnToggle = document.getElementById("theme-toggle");
  if (btnToggle) {
    btnToggle.addEventListener("click", alternarTema);
  }
}

function inicializarAbas() {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".tab-btn")
        .forEach((b) => b.classList.remove("active"));
      document
        .querySelectorAll(".tab-content")
        .forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
    });
  });
}

function inicializarCopia() {
  document
    .querySelectorAll(".btn-copiar")
    .forEach((btn) =>
      btn.addEventListener("click", () => copiarTexto(btn.dataset.target, btn)),
    );
}

function inicializarPWA() {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  const banner = document.getElementById("install-banner");
  const btnInstalar = document.getElementById("btn-instalar-pwa");
  const btnFechar = document.getElementById("btn-fechar-banner");

  if (!banner || !btnInstalar || !btnFechar) return;

  let deferredPrompt = null;

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    if (localStorage.getItem(INSTALL_DISMISSED_KEY) === "1") return;

    deferredPrompt = event;
    banner.hidden = false;
  });

  btnInstalar.addEventListener("click", async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    banner.hidden = true;
  });

  btnFechar.addEventListener("click", () => {
    banner.hidden = true;
    localStorage.setItem(INSTALL_DISMISSED_KEY, "1");
  });

  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    banner.hidden = true;
  });
}

inicializarPWA();
inicializarTema();
inicializarAbas();
inicializarCopia();
initIntervalo();
initSoma();
initConversor();
initHistorico();
