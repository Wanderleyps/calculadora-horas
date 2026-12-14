import { initConversor } from "./converter.js";
import { copiarTexto } from "./formatters.js";
import { initHistorico } from "./history.js";
import { initIntervalo } from "./interval.js";
import { initSoma } from "./sum-sub.js";

const THEME_KEY = "calc_horas_theme_v1";

function aplicarTema(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const isDark = theme === "dark";
  document.getElementById("theme-icon").innerText = isDark ? "☀️" : "🌙";
  document.getElementById("theme-label").innerText = isDark
    ? "Modo claro"
    : "Modo escuro";
  localStorage.setItem(THEME_KEY, theme);
}

function alternarTema() {
  const atual = document.documentElement.getAttribute("data-theme") || "light";
  aplicarTema(atual === "dark" ? "light" : "dark");
}

function inicializarTema() {
  const salvo = localStorage.getItem(THEME_KEY);
  if (salvo === "dark" || salvo === "light") {
    aplicarTema(salvo);
  } else if (
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  ) {
    aplicarTema("dark");
  } else {
    aplicarTema("light");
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

inicializarTema();
inicializarAbas();
inicializarCopia();
initIntervalo();
initSoma();
initConversor();
initHistorico();
