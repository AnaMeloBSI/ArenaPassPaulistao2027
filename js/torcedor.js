function gerarDadosIniciaisPartidas() {
  const variacao = () => Math.floor(Math.random() * 11) - 5;

  const base = {
    "palmeiras-corinthians": {
      nome: "Palmeiras × Corinthians",
      local: "Allianz Parque • Domingo, 16:00",
      demanda: "Alta demanda",
      capacidadeTotal: 25600,
      ocupacaoBase: 76,
      statusOcupacao: "Alta",
      corOcupacao: "danger",
      tendenciaBase: 14,
      ajuste: 0
    },
    "saopaulo-santos": {
      nome: "São Paulo × Santos",
      local: "MorumBIS • Quarta-feira, 21:30",
      demanda: "Demanda moderada",
      capacidadeTotal: 24480,
      ocupacaoBase: 58,
      statusOcupacao: "Moderada",
      corOcupacao: "warning",
      tendenciaBase: 8,
      ajuste: 0
    },
    "corinthians-saopaulo": {
      nome: "Corinthians × São Paulo",
      local: "Neo Química Arena • Domingo, 18:30",
      demanda: "Alta demanda",
      capacidadeTotal: 26300,
      ocupacaoBase: 83,
      statusOcupacao: "Alta",
      corOcupacao: "danger",
      tendenciaBase: 19,
      ajuste: 0
    },
    "pontepreta-guarani": {
      nome: "Ponte Preta × Guarani",
      local: "Moisés Lucarelli • Sábado, 19:00",
      demanda: "Demanda moderada",
      capacidadeTotal: 12630,
      ocupacaoBase: 54,
      statusOcupacao: "Moderada",
      corOcupacao: "warning",
      tendenciaBase: 6,
      ajuste: 0
    },
    "novorizontino-mirassol": {
      nome: "Novorizontino × Mirassol",
      local: "Jorge Ismael de Biasi • Sábado, 16:00",
      demanda: "Baixa procura",
      capacidadeTotal: 10060,
      ocupacaoBase: 34,
      statusOcupacao: "Baixa",
      corOcupacao: "secondary",
      tendenciaBase: -6,
      ajuste: 0
    },
    "ituano-saobernardo": {
      nome: "Ituano × São Bernardo",
      local: "Novelli Júnior • Quinta-feira, 19:30",
      demanda: "Baixa procura",
      capacidadeTotal: 10320,
      ocupacaoBase: 28,
      statusOcupacao: "Baixa",
      corOcupacao: "secondary",
      tendenciaBase: -9,
      ajuste: 0
    }
  };

  const partidas = {};
  Object.keys(base).forEach((id) => {
    const p = base[id];
    const ocupacao = Math.max(15, Math.min(95, p.ocupacaoBase + variacao()));
    const vendidos = Math.round((p.capacidadeTotal * ocupacao) / 100);
    const tendVal = p.tendenciaBase + (Math.floor(Math.random() * 5) - 2);
    const sinal = tendVal >= 0 ? "+" : "";

    partidas[id] = {
      nome: p.nome,
      local: p.local,
      demanda: p.demanda,
      capacidadeTotal: p.capacidadeTotal,
      ocupacao,
      statusOcupacao: p.statusOcupacao,
      corOcupacao: p.corOcupacao,
      vendidos,
      tendencia: `${sinal}${tendVal}% hoje`,
      ajuste: p.ajuste
    };
  });

  return partidas;
}

window.ArenaPassState = {
  partidaAtualId: "palmeiras-corinthians",
  percentualAjuste: 0,
  tempoRestante: 299,
  tetoMaximo: 30,
  partidas: gerarDadosIniciaisPartidas()
};

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

window.selecionarPartidaArenaPass = function (partidaId) {
  const partida = window.ArenaPassState.partidas[partidaId];
  if (!partida) return;

  window.ArenaPassState.partidaAtualId = partidaId;
  window.ArenaPassState.percentualAjuste = partida.ajuste || 0;

  const nomeEl = document.getElementById("nome-partida-atual");
  const localEl = document.getElementById("local-partida-atual");
  const badgeEl = document.getElementById("torcedor-demand-badge");

  if (nomeEl) nomeEl.textContent = partida.nome;
  if (localEl) localEl.textContent = partida.local;
  if (badgeEl) {
    const icone = partida.demanda === "Baixa procura" ? "bi-graph-down-arrow" : "bi-fire";
    badgeEl.innerHTML = `<i class="bi ${icone} me-1"></i> ${partida.demanda}`;
  }

  document.querySelectorAll(".btn-selecionar-jogo").forEach((b) => {
    if (b.dataset.id === partidaId) {
      b.classList.replace("btn-outline-primary", "btn-primary");
    } else {
      b.classList.replace("btn-primary", "btn-outline-primary");
    }
  });

  if (typeof window.sincronizarPainelGestor === "function") {
    window.sincronizarPainelGestor(partidaId);
  }

  atualizarTotalTorcedor();
};

function atualizarTotalTorcedor() {
  const selectSetor = document.getElementById("select-setor");
  const selectQtd = document.getElementById("select-qtd");
  const checkMeia = document.getElementById("check-meia-entrada");
  const valorTotalEl = document.getElementById("valor-total");
  const badgeAjusteEl = document.getElementById("badge-ajuste-ativo");
  const badgeMeiaEl = document.getElementById("badge-meia-ativo");
  const detalheMeiaValorEl = document.getElementById("detalhe-calculo-meia");

  if (!selectSetor || !selectQtd || !valorTotalEl) return;

  const ajuste = window.ArenaPassState.percentualAjuste || 0;
  const fator = 1 + ajuste / 100;
  const ehMeia = Boolean(checkMeia && checkMeia.checked);
  const fatorMeia = ehMeia ? 0.5 : 1;

  Array.from(selectSetor.options).forEach((opt) => {
    if (!opt.value) {
      opt.textContent = "Selecione o setor";
      return;
    }
    const base = parseFloat(opt.value);
    const nomeSetor = opt.textContent.split("—")[0].trim();
    const valorInteira = base * fator;
    const valorFinalUnit = valorInteira * fatorMeia;
    opt.textContent = ehMeia
      ? `${nomeSetor} — ${formatarMoeda(valorFinalUnit)} (Meia | Inteira: ${formatarMoeda(valorInteira)})`
      : `${nomeSetor} — ${formatarMoeda(valorInteira)}`;
  });

  const precoBase = parseFloat(selectSetor.value);
  const qtd = parseInt(selectQtd.value, 10) || 0;

  if (!isNaN(precoBase) && qtd > 0) {
    const valorInteira = precoBase * fator;
    const total = valorInteira * fatorMeia * qtd;
    valorTotalEl.textContent = `Total: ${formatarMoeda(total)}`;

    if (detalheMeiaValorEl) {
      if (ehMeia) {
        detalheMeiaValorEl.textContent = `Inteira do setor: ${formatarMoeda(valorInteira)} • Meia-entrada (50%): ${formatarMoeda(valorInteira * 0.5)} cada`;
        detalheMeiaValorEl.classList.remove("d-none");
      } else {
        detalheMeiaValorEl.classList.add("d-none");
      }
    }
  } else {
    valorTotalEl.textContent = "Total: R$ 0,00";
    if (detalheMeiaValorEl) detalheMeiaValorEl.classList.add("d-none");
  }

  if (badgeAjusteEl) {
    if (ajuste !== 0) {
      const sinal = ajuste > 0 ? "+" : "";
      badgeAjusteEl.textContent = `Ajuste demanda: ${sinal}${ajuste}%`;
      badgeAjusteEl.classList.remove("d-none");
    } else {
      badgeAjusteEl.classList.add("d-none");
    }
  }

  if (badgeMeiaEl) {
    badgeMeiaEl.classList.toggle("d-none", !ehMeia);
  }
}

window.atualizarTotalTorcedor = atualizarTotalTorcedor;

function iniciarCronometroReserva() {
  const timerEl = document.getElementById("timer-reserva");
  if (!timerEl) return;

  setInterval(() => {
    if (window.ArenaPassState.tempoRestante <= 0) {
      timerEl.textContent = "00:00";
      timerEl.classList.replace("bg-primary", "bg-danger");
      return;
    }

    const min = String(Math.floor(window.ArenaPassState.tempoRestante / 60)).padStart(2, "0");
    const seg = String(window.ArenaPassState.tempoRestante % 60).padStart(2, "0");
    timerEl.textContent = `${min}:${seg}`;
    window.ArenaPassState.tempoRestante -= 1;
  }, 1000);
}

document.addEventListener("DOMContentLoaded", () => {
  const selectSetor = document.getElementById("select-setor");
  const selectQtd = document.getElementById("select-qtd");
  const checkMeia = document.getElementById("check-meia-entrada");

  if (selectSetor) selectSetor.addEventListener("change", atualizarTotalTorcedor);
  if (selectQtd) selectQtd.addEventListener("input", atualizarTotalTorcedor);
  if (checkMeia) checkMeia.addEventListener("change", atualizarTotalTorcedor);

  atualizarTotalTorcedor();
  iniciarCronometroReserva();
});