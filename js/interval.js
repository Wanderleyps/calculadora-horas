import {
  formatarNumeroBR,
  formatarSegundosParaRelogio,
  timeParaSegundos,
} from "./formatters.js";

const elInicio = document.getElementById("hora-inicio");
const elFim = document.getElementById("hora-fim");
const elDescH = document.getElementById("desconto-horas");
const elDescM = document.getElementById("desconto-minutos");

export function calcularIntervalo() {
  const segInicio = timeParaSegundos(elInicio.value);
  const segFim = timeParaSegundos(elFim.value);
  const badgeVirada = document.getElementById("badge-virada");

  let diffBruta = segFim - segInicio;
  if (diffBruta < 0) {
    diffBruta += 86400;
    badgeVirada.style.display = "inline-block";
  } else {
    badgeVirada.style.display = "none";
  }

  const descontoSeg =
    (parseInt(elDescH.value) || 0) * 3600 + (parseInt(elDescM.value) || 0) * 60;
  const diffLiquida = diffBruta - descontoSeg;

  document.getElementById("res-intervalo-main").innerText =
    formatarSegundosParaRelogio(diffLiquida);
  document.getElementById("res-intervalo-dec").innerText =
    `${formatarNumeroBR(diffLiquida / 3600)} h`;
  document.getElementById("res-intervalo-min").innerText =
    `${Math.round(diffLiquida / 60)} min`;
  document.getElementById("res-intervalo-bruto").innerText =
    formatarSegundosParaRelogio(diffBruta).slice(0, 5);
}

export function setAgora(inputId) {
  const agora = new Date();
  const hh = String(agora.getHours()).padStart(2, "0");
  const mm = String(agora.getMinutes()).padStart(2, "0");
  document.getElementById(inputId).value = `${hh}:${mm}`;
  calcularIntervalo();
}

export function preencherExemploTurno() {
  elInicio.value = "22:00";
  elFim.value = "06:30";
  elDescH.value = 1;
  elDescM.value = 0;
  calcularIntervalo();
}

export function limparIntervalo() {
  elInicio.value = "00:00";
  elFim.value = "00:00";
  elDescH.value = 0;
  elDescM.value = 0;
  calcularIntervalo();
}

export function obterResumoIntervalo() {
  const ini = elInicio.value || "00:00";
  const fim = elFim.value || "00:00";
  const dh = parseInt(elDescH.value) || 0;
  const dm = parseInt(elDescM.value) || 0;
  const pausaTxt = dh > 0 || dm > 0 ? ` (pausa: ${dh}h ${dm}m)` : "";
  return {
    modeLabel: "Intervalo / Turno",
    detail: `${ini} às ${fim}${pausaTxt}`,
    value: document.getElementById("res-intervalo-main").innerText,
  };
}

export function initIntervalo() {
  [elInicio, elFim, elDescH, elDescM].forEach((el) =>
    el.addEventListener("input", calcularIntervalo),
  );
  document
    .getElementById("btn-exemplo-turno")
    .addEventListener("click", preencherExemploTurno);
  document
    .getElementById("btn-limpar-intervalo")
    .addEventListener("click", limparIntervalo);
  document
    .querySelectorAll(".btn-agora")
    .forEach((btn) =>
      btn.addEventListener("click", () => setAgora(btn.dataset.target)),
    );
  calcularIntervalo();
}
