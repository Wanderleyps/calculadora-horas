export function formatarSegundosParaRelogio(totalSegundos) {
  const negativo = totalSegundos < 0;
  const absSeg = Math.abs(Math.round(totalSegundos));
  const h = Math.floor(absSeg / 3600);
  const m = Math.floor((absSeg % 3600) / 60);
  const s = absSeg % 60;
  const pad = (n) => String(n).padStart(2, "0");
  return `${negativo ? "-" : ""}${pad(h)}:${pad(m)}:${pad(s)}`;
}

export function formatarNumeroBR(num, casas = 2) {
  return num.toLocaleString("pt-BR", {
    minimumFractionDigits: casas,
    maximumFractionDigits: casas,
  });
}

export function timeParaSegundos(timeStr) {
  if (!timeStr) return 0;
  const partes = timeStr.split(":").map(Number);
  return (partes[0] || 0) * 3600 + (partes[1] || 0) * 60 + (partes[2] || 0);
}

export function escaparHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function copiarTexto(elementId, btnEl) {
  const texto = document.getElementById(elementId).innerText;
  navigator.clipboard.writeText(texto).then(() => {
    const original = btnEl.innerText;
    btnEl.innerText = "Copiado!";
    setTimeout(() => (btnEl.innerText = original), 1500);
  });
}
