import { formatarNumeroBR, formatarSegundosParaRelogio } from "./formatters.js";

const elConvValor = document.getElementById("conv-valor");
const elConvUnidade = document.getElementById("conv-unidade");

export function calcularConversao() {
  const val = parseFloat(elConvValor.value) || 0;
  const unidade = elConvUnidade.value;
  let seg = 0;

  switch (unidade) {
    case "dias":
      seg = val * 86400;
      break;
    case "horas":
      seg = val * 3600;
      break;
    case "minutos":
      seg = val * 60;
      break;
    case "segundos":
      seg = val;
      break;
  }

  document.getElementById("res-conv-relogio").innerText =
    formatarSegundosParaRelogio(seg);
  document.getElementById("res-conv-dias").innerText = formatarNumeroBR(
    seg / 86400,
    3,
  );
  document.getElementById("res-conv-horas").innerText = formatarNumeroBR(
    seg / 3600,
    2,
  );
  document.getElementById("res-conv-min").innerText = formatarNumeroBR(
    seg / 60,
    1,
  );
  document.getElementById("res-conv-seg").innerText =
    Math.round(seg).toLocaleString("pt-BR");
}

export function obterResumoConversao() {
  const val = elConvValor.value || "0";
  const un = elConvUnidade.options[elConvUnidade.selectedIndex].text;
  return {
    modeLabel: "Conversor",
    detail: `${val} (${un})`,
    value: document.getElementById("res-conv-relogio").innerText,
  };
}

export function initConversor() {
  elConvValor.addEventListener("input", calcularConversao);
  elConvUnidade.addEventListener("change", calcularConversao);
  calcularConversao();
}
