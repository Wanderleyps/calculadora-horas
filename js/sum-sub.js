import { formatarNumeroBR, formatarSegundosParaRelogio } from "./formatters.js";

const listaLinhas = document.getElementById("lista-linhas");

export function calcularSoma() {
  let totalSegundos = 0;
  document.querySelectorAll(".calc-line").forEach((linha, idx) => {
    const opEl = linha.querySelector(".op-select");
    const sinal = idx === 0 || !opEl || opEl.value === "+" ? 1 : -1;
    const h = parseFloat(linha.querySelector(".in-h").value) || 0;
    const m = parseFloat(linha.querySelector(".in-m").value) || 0;
    const s = parseFloat(linha.querySelector(".in-s").value) || 0;
    totalSegundos += sinal * (h * 3600 + m * 60 + s);
  });

  document.getElementById("res-soma-main").innerText =
    formatarSegundosParaRelogio(totalSegundos);
  document.getElementById("res-soma-dec").innerText =
    `${formatarNumeroBR(totalSegundos / 3600)} h`;
  document.getElementById("res-soma-min").innerText =
    `${formatarNumeroBR(totalSegundos / 60, 1)} min`;
  document.getElementById("res-soma-dias").innerText =
    `${formatarNumeroBR(totalSegundos / 86400)} dias`;
}

export function adicionarLinha(op = "+", h = 0, m = 0, s = 0) {
  const isFirst = listaLinhas.children.length === 0;
  const div = document.createElement("div");
  div.className = "calc-line";

  div.innerHTML = `
    ${
      !isFirst
        ? `
      <div class="input-group">
        <label>Op.</label>
        <select class="op-select">
          <option value="+" ${op === "+" ? "selected" : ""}>+</option>
          <option value="-" ${op === "-" ? "selected" : ""}>−</option>
        </select>
      </div>
    `
        : ""
    }
    <div class="input-group">
      <label>Horas</label>
      <input type="number" class="in-h" min="0" value="${h}">
    </div>
    <div class="input-group">
      <label>Minutos</label>
      <input type="number" class="in-m" min="0" value="${m}">
    </div>
    <div class="input-group">
      <label>Segundos</label>
      <input type="number" class="in-s" min="0" value="${s}">
    </div>
    <button type="button" class="btn btn-icon-danger btn-remover-linha" title="Remover linha">✕</button>
  `;

  div
    .querySelectorAll("input, select")
    .forEach((el) => el.addEventListener("input", calcularSoma));

  div.querySelector(".btn-remover-linha").addEventListener("click", (e) => {
    if (listaLinhas.children.length <= 1) return;
    e.currentTarget.closest(".calc-line").remove();
    const primeira = listaLinhas.firstElementChild;
    const selectOp = primeira.querySelector(".op-select");
    if (selectOp) selectOp.closest(".input-group").remove();
    calcularSoma();
  });

  listaLinhas.appendChild(div);
  calcularSoma();
}

export function resetarSoma() {
  listaLinhas.innerHTML = "";
  adicionarLinha("+", 0, 0, 0);
  adicionarLinha("+", 0, 0, 0);
}

export function obterResumoSoma() {
  const partes = [];
  document.querySelectorAll(".calc-line").forEach((linha, idx) => {
    const opEl = linha.querySelector(".op-select");
    const op = idx === 0 ? "" : opEl && opEl.value === "-" ? "− " : "+ ";
    const h = parseFloat(linha.querySelector(".in-h").value) || 0;
    const m = parseFloat(linha.querySelector(".in-m").value) || 0;
    const s = parseFloat(linha.querySelector(".in-s").value) || 0;
    partes.push(`${op}${h}h ${m}m ${s}s`);
  });
  return {
    modeLabel: "Somar / Subtrair",
    detail: partes.join(" "),
    value: document.getElementById("res-soma-main").innerText,
  };
}

export function initSoma() {
  document
    .getElementById("btn-adicionar-linha")
    .addEventListener("click", () => adicionarLinha());
  document
    .getElementById("btn-resetar-soma")
    .addEventListener("click", resetarSoma);

  adicionarLinha("+", 4, 30, 0);
  adicionarLinha("+", 3, 45, 0);
}
