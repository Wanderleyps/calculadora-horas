import { obterResumoConversao } from "./converter.js";
import { escaparHTML } from "./formatters.js";
import { obterResumoIntervalo } from "./interval.js";
import { obterResumoSoma } from "./sum-sub.js";

const HISTORY_KEY = "calc_horas_history_v1";
const MAX_HISTORY = 15;

function carregarHistorico() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function persistirHistorico(items) {
  localStorage.setItem(
    HISTORY_KEY,
    JSON.stringify(items.slice(0, MAX_HISTORY)),
  );
}

function montarResumoCalculo(modo) {
  if (modo === "intervalo") return obterResumoIntervalo();
  if (modo === "somar") return obterResumoSoma();
  return obterResumoConversao();
}

export function salvarNoHistorico(modo, btnEl) {
  const resumo = montarResumoCalculo(modo);
  const items = carregarHistorico();
  items.unshift({
    id: Date.now() + "-" + Math.random().toString(36).slice(2, 6),
    ...resumo,
  });
  persistirHistorico(items);
  renderizarHistorico();

  if (btnEl) {
    const original = btnEl.innerText;
    btnEl.innerText = "Salvo!";
    setTimeout(() => (btnEl.innerText = original), 1400);
  }
}

export function removerItemHistorico(id) {
  const filtrados = carregarHistorico().filter((item) => item.id !== id);
  persistirHistorico(filtrados);
  renderizarHistorico();
}

export function limparHistorico() {
  localStorage.removeItem(HISTORY_KEY);
  renderizarHistorico();
}

export function renderizarHistorico() {
  const container = document.getElementById("lista-historico");
  const items = carregarHistorico();

  if (!items.length) {
    container.innerHTML =
      '<div class="history-empty">Nenhum cálculo salvo ainda. Clique em <strong>Salvar</strong> em qualquer resultado para registrar aqui.</div>';
    return;
  }

  container.innerHTML = items
    .map(
      (item) => `
      <div class="history-item">
        <div class="history-info">
          <span class="history-mode">${escaparHTML(item.modeLabel)}</span>
          <span class="history-detail" title="${escaparHTML(item.detail)}">${escaparHTML(item.detail)}</span>
        </div>
        <div class="history-right">
          <span class="history-value">${escaparHTML(item.value)}</span>
          <button type="button" class="btn-mini-del" data-id="${item.id}" title="Remover item">✕</button>
        </div>
      </div>
    `,
    )
    .join("");

  container
    .querySelectorAll(".btn-mini-del")
    .forEach((btn) =>
      btn.addEventListener("click", () => removerItemHistorico(btn.dataset.id)),
    );
}

export function initHistorico() {
  document
    .getElementById("btn-limpar-historico")
    .addEventListener("click", limparHistorico);
  document
    .querySelectorAll(".btn-salvar")
    .forEach((btn) =>
      btn.addEventListener("click", () =>
        salvarNoHistorico(btn.dataset.modo, btn),
      ),
    );
  renderizarHistorico();
}
