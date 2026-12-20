# Calculadora de Horas

Aplicação web estática desenvolvida em HTML, CSS e JavaScript (ES Modules), sem dependências externas ou etapa de build, para cálculos de tempo no dia a dia.

## Acesso

* **GitHub Pages:** `https://Wanderleyps.github.io/calculadora-horas/`

## Funcionalidades

- **Intervalo / Turno:** Calcula a diferença entre hora inicial e final com desconto de pausa (horas e minutos), detecção automática de virada de dia (`+1 dia`) e botão rápido (`Agora`) para preencher a hora atual.
- **Somar / Subtrair:** Permite adicionar ou remover linhas de horas, minutos e segundos com operadores individuais (`+` ou `−`) e exibir o resultado acumulado em formato relógio, decimal, minutos e dias.
- **Converter:** Converte valores entre horas, minutos, segundos e dias (24h) para o formato `HH:MM:SS` e suas respectivas equivalências.
- **Histórico e Tema:** Salva cálculos selecionados e a preferência de tema claro/escuro no `localStorage` do navegador, além de permitir copiar resultados com um clique.
* **PWA (Progressive Web App):** Pode ser instalada no desktop ou celular e funciona offline por meio do `manifest.json` e do Service Worker (`sw.js`) com cache dos arquivos estáticos.
