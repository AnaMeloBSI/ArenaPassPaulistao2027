window.ArenaPassState = {
  partidaAtualId: "palmeiras-corinthians",
  percentualAjuste: 0,
  tempoRestante: 299,
  tetoMaximo: 30,
  partidas: {
    "palmeiras-corinthians": {
      nome: "Palmeiras × Corinthians",
      local: "Nubank Parque • Domingo, 16:00",
      demanda: "Alta demanda",
      capacidadeTotal: 25600,
      ocupacao: 72,
      statusOcupacao: "Alta",
      corOcupacao: "danger",
      vendidos: 18450,
      tendencia: "+14% hoje",
      ajuste: 0
    },
    "saopaulo-santos": {
      nome: "São Paulo × Santos",
      local: "MorumBIS • Quarta-feira, 21:30",
      demanda: "Demanda moderada",
      capacidadeTotal: 24480,
      ocupacao: 58,
      statusOcupacao: "Moderada",
      corOcupacao: "warning",
      vendidos: 14200,
      tendencia: "+8% hoje",
      ajuste: 0
    },
    "corinthians-saopaulo": {
      nome: "Corinthians × São Paulo",
      local: "Neo Química Arena • Domingo, 18:30",
      demanda: "Alta demanda",
      capacidadeTotal: 26300,
      ocupacao: 84,
      statusOcupacao: "Alta",
      corOcupacao: "danger",
      vendidos: 22100,
      tendencia: "+19% hoje",
      ajuste: 0
    },
    "pontepreta-guarani": {
      nome: "Ponte Preta × Guarani",
      local: "Moisés Lucarelli • Sábado, 19:00",
      demanda: "Demanda moderada",
      capacidadeTotal: 12630,
      ocupacao: 56,
      statusOcupacao: "Moderada",
      corOcupacao: "warning",
      vendidos: 7070,
      tendencia: "+5% hoje",
      ajuste: 0
    },
    "novorizontino-mirassol": {
      nome: "Novorizontino × Mirassol",
      local: "Jorge Ismael de Biasi • Sábado, 16:00",
      demanda: "Baixa procura",
      capacidadeTotal: 10060,
      ocupacao: 34,
      statusOcupacao: "Baixa",
      corOcupacao: "secondary",
      vendidos: 3420,
      tendencia: "-6% hoje",
      ajuste: 0
    },
    "ituano-saobernardo": {
      nome: "Ituano × São Bernardo",
      local: "Novelli Júnior • Quinta-feira, 19:30",
      demanda: "Baixa procura",
      capacidadeTotal: 10320,
      ocupacao: 28,
      statusOcupacao: "Baixa",
      corOcupacao: "secondary",
      vendidos: 2890,
      tendencia: "-9% hoje",
      ajuste: 0
    }
  }
};

// Jogos adicionais fictícios para avaliação: dois mandos por clube.
Object.assign(window.ArenaPassState.partidas, {
  "palmeiras-mirassol": {
    "nome": "Palmeiras × Mirassol",
    "local": "Nubank Parque • Sábado, 16:00",
    "demanda": "Baixa procura",
    "capacidadeTotal": 25600,
    "ocupacao": 32,
    "statusOcupacao": "Baixa",
    "corOcupacao": "secondary",
    "vendidos": 8192,
    "tendencia": "-5% hoje",
    "ajuste": 0
  },
  "corinthians-ituano": {
    "nome": "Corinthians × Ituano",
    "local": "Neo Química Arena • Quarta-feira, 19:30",
    "demanda": "Baixa procura",
    "capacidadeTotal": 26300,
    "ocupacao": 40,
    "statusOcupacao": "Baixa",
    "corOcupacao": "secondary",
    "vendidos": 10520,
    "tendencia": "-5% hoje",
    "ajuste": 0
  },
  "saopaulo-novorizontino": {
    "nome": "São Paulo × Novorizontino",
    "local": "MorumBIS • Sábado, 16:00",
    "demanda": "Baixa procura",
    "capacidadeTotal": 24480,
    "ocupacao": 35,
    "statusOcupacao": "Baixa",
    "corOcupacao": "secondary",
    "vendidos": 8568,
    "tendencia": "-5% hoje",
    "ajuste": 0
  },
  "santos-palmeiras": {
    "nome": "Santos × Palmeiras",
    "local": "Vila Belmiro • Quarta-feira, 19:30",
    "demanda": "Alta demanda",
    "capacidadeTotal": 14000,
    "ocupacao": 85,
    "statusOcupacao": "Alta",
    "corOcupacao": "danger",
    "vendidos": 11900,
    "tendencia": "+12% hoje",
    "ajuste": 0
  },
  "santos-guarani": {
    "nome": "Santos × Guarani",
    "local": "Vila Belmiro • Sábado, 16:00",
    "demanda": "Baixa procura",
    "capacidadeTotal": 14000,
    "ocupacao": 38,
    "statusOcupacao": "Baixa",
    "corOcupacao": "secondary",
    "vendidos": 5320,
    "tendencia": "-5% hoje",
    "ajuste": 0
  },
  "pontepreta-saobernardo": {
    "nome": "Ponte Preta × São Bernardo",
    "local": "Moisés Lucarelli • Quarta-feira, 19:30",
    "demanda": "Baixa procura",
    "capacidadeTotal": 12630,
    "ocupacao": 29,
    "statusOcupacao": "Baixa",
    "corOcupacao": "secondary",
    "vendidos": 3663,
    "tendencia": "-5% hoje",
    "ajuste": 0
  },
  "guarani-pontepreta": {
    "nome": "Guarani × Ponte Preta",
    "local": "Brinco de Ouro • Sábado, 16:00",
    "demanda": "Alta demanda",
    "capacidadeTotal": 15000,
    "ocupacao": 82,
    "statusOcupacao": "Alta",
    "corOcupacao": "danger",
    "vendidos": 12300,
    "tendencia": "+12% hoje",
    "ajuste": 0
  },
  "guarani-ituano": {
    "nome": "Guarani × Ituano",
    "local": "Brinco de Ouro • Quarta-feira, 19:30",
    "demanda": "Baixa procura",
    "capacidadeTotal": 15000,
    "ocupacao": 34,
    "statusOcupacao": "Baixa",
    "corOcupacao": "secondary",
    "vendidos": 5100,
    "tendencia": "-5% hoje",
    "ajuste": 0
  },
  "novorizontino-corinthians": {
    "nome": "Novorizontino × Corinthians",
    "local": "Jorge Ismael de Biasi • Sábado, 16:00",
    "demanda": "Alta demanda",
    "capacidadeTotal": 10060,
    "ocupacao": 87,
    "statusOcupacao": "Alta",
    "corOcupacao": "danger",
    "vendidos": 8752,
    "tendencia": "+12% hoje",
    "ajuste": 0
  },
  "mirassol-novorizontino": {
    "nome": "Mirassol × Novorizontino",
    "local": "José Maria de Campos Maia • Quarta-feira, 19:30",
    "demanda": "Alta demanda",
    "capacidadeTotal": 10000,
    "ocupacao": 78,
    "statusOcupacao": "Alta",
    "corOcupacao": "danger",
    "vendidos": 7800,
    "tendencia": "+12% hoje",
    "ajuste": 0
  },
  "mirassol-saopaulo": {
    "nome": "Mirassol × São Paulo",
    "local": "José Maria de Campos Maia • Sábado, 16:00",
    "demanda": "Baixa procura",
    "capacidadeTotal": 10000,
    "ocupacao": 43,
    "statusOcupacao": "Baixa",
    "corOcupacao": "secondary",
    "vendidos": 4300,
    "tendencia": "-5% hoje",
    "ajuste": 0
  },
  "ituano-santos": {
    "nome": "Ituano × Santos",
    "local": "Novelli Júnior • Quarta-feira, 19:30",
    "demanda": "Alta demanda",
    "capacidadeTotal": 10320,
    "ocupacao": 81,
    "statusOcupacao": "Alta",
    "corOcupacao": "danger",
    "vendidos": 8359,
    "tendencia": "+12% hoje",
    "ajuste": 0
  },
  "saobernardo-ituano": {
    "nome": "São Bernardo × Ituano",
    "local": "Primeiro de Maio • Sábado, 16:00",
    "demanda": "Alta demanda",
    "capacidadeTotal": 10000,
    "ocupacao": 76,
    "statusOcupacao": "Alta",
    "corOcupacao": "danger",
    "vendidos": 7600,
    "tendencia": "+12% hoje",
    "ajuste": 0
  },
  "saobernardo-palmeiras": {
    "nome": "São Bernardo × Palmeiras",
    "local": "Primeiro de Maio • Quarta-feira, 19:30",
    "demanda": "Baixa procura",
    "capacidadeTotal": 10000,
    "ocupacao": 42,
    "statusOcupacao": "Baixa",
    "corOcupacao": "secondary",
    "vendidos": 4200,
    "tendencia": "-5% hoje",
    "ajuste": 0
  }
});

// Promoções temporárias locais — valores demonstrativos.
const apPromoKey='ap_promocoes_41';
let apPromos={};try{apPromos=JSON.parse(localStorage.getItem(apPromoKey)||'{}')||{}}catch{}
function apSavePromos(){try{localStorage.setItem(apPromoKey,JSON.stringify(apPromos))}catch{}}
window.apPromo=(id,base)=>{const r=apPromos[id];return r&&r.end>Date.now()&&(base==null||r.sector==='all'||Number(r.sector)===Number(base))?r:null};
// Limites comerciais internos de demonstração, por setor (não são valores oficiais da FPF).
window.apPriceBounds=(id,base)=>{const t=ArenaPassState.partidas[id]?.tetoMaximo||30;return {min:Math.round(base*(1-t/100)*100)/100,max:Math.round(base*(1+t/100)*100)/100}};
window.apWithinBounds=(id,base,value)=>{const b=apPriceBounds(id,base),v=Math.round(value*100)/100;return Number.isFinite(v)&&v>=b.min&&v<=b.max};
window.apRegular=(id,base)=>base*(1+(ArenaPassState.partidas[id]?.ajuste||0)/100);
window.apPrice=(id,base)=>{const r=apPromo(id,base);return Math.round(apRegular(id,base)*(1-(r?.discount||0)/100)*100)/100};
window.apDate=t=>new Date(t).toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo',dateStyle:'short',timeStyle:'short'})+' (Brasília)';
window.apCreatePromo=(id,discount,sector,end)=>{const p=ArenaPassState.partidas[id];if(!p||!window.apManagerAllowed?.()||!window.apCanManage?.(id)||!Number.isFinite(discount)||discount<=0||discount>Math.min(30,p.tetoMaximo||30)||!['all','80','120','160'].includes(String(sector))||!Number.isFinite(end)||end<=Date.now())return false;const regular=p.ajuste||0;if((1+regular/100)*(1-discount/100)<1-(p.tetoMaximo||30)/100-1e-9)return false;if(![80,120,160].filter(b=>sector==='all'||Number(sector)===b).every(b=>apWithinBounds(id,b,apRegular(id,b)*(1-discount/100))))return false;apPromos[id]={discount,sector:String(sector),start:Date.now(),end};apSavePromos();window.apRefreshPromo?.();return true};
window.apEndPromo=id=>{if(!window.apManagerAllowed?.()||!window.apCanManage?.(id))return;delete apPromos[id];apSavePromos();window.apRefreshPromo?.()};
window.apReservationEnd=0;
function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

window.selecionarPartidaArenaPass = function (partidaId) {
  const partida = window.ArenaPassState.partidas[partidaId];
  if (!partida || (window.apManagerAllowed?.() && !window.apCanManage?.(partidaId))) return;

  
  window.ArenaPassState.tetoMaximo = partida.tetoMaximo || 30;
  const validade=document.getElementById('texto-validade-reserva');if(validade)validade.textContent=`Válido por ${partida.reservaMinutos||10} minutos`;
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

  const cardButton = [...document.querySelectorAll('.btn-selecionar-jogo')].find(b => b.dataset.id === partidaId);
  const crests = cardButton?.parentElement.querySelector('.ap-match-crests');
  const target = document.getElementById('ap-checkout-crests');
  if (target && crests) {
    target.replaceChildren(...[...crests.children].map(node => node.cloneNode(true)));
    target.setAttribute('aria-label', crests.getAttribute('aria-label') || partida.nome);
    target.querySelectorAll('img').forEach(img => { img.loading = 'eager'; });
  }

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

  if (!selectSetor || !selectQtd || !valorTotalEl) return;

  const ajuste = window.ArenaPassState.percentualAjuste || 0;
  const fator = 1 + ajuste / 100;
  const ehMeia = checkMeia && checkMeia.checked;
  const fatorMeia = ehMeia ? 0.5 : 1;

  Array.from(selectSetor.options).forEach((opt) => {
    if (!opt.value) {
      opt.textContent = "Selecione o setor";
      return;
    }
    const base = parseFloat(opt.value);
    const nomeSetor = opt.textContent.split("—")[0].trim();
    opt.textContent = `${nomeSetor} — ${formatarMoeda(apPrice(ArenaPassState.partidaAtualId,base) * fatorMeia)}`;
  });

  if (badgeMeiaEl) {
    badgeMeiaEl.classList.toggle("d-none", !ehMeia);
  }

  const precoBase = parseFloat(selectSetor.value);
  const qtd = parseInt(selectQtd.value, 10) || 0;

  if (!isNaN(precoBase) && qtd > 0) {
    const total = apPrice(ArenaPassState.partidaAtualId,precoBase) * fatorMeia * qtd;
    valorTotalEl.textContent = `Total: ${formatarMoeda(total)}`;
  } else {
    valorTotalEl.textContent = "Total: R$ 0,00";
  }

  const promoBox=document.getElementById('ap-fan-promo');
  if(promoBox){const id=ArenaPassState.partidaAtualId, r=apPromo(id,Number(selectSetor.value)||null);promoBox.hidden=!r;promoBox.innerHTML=r?`<strong>Preço promocional — ${r.discount}% de desconto</strong><br>Válido até ${apDate(r.end)}.${selectSetor.value?`<br><s>${formatarMoeda(apRegular(id,Number(selectSetor.value))*fatorMeia)}</s> → <strong>${formatarMoeda(apPrice(id,Number(selectSetor.value))*fatorMeia)}</strong>`:' Selecione um setor participante.'}`:'';}
  if (badgeAjusteEl) {
    if (ajuste !== 0) {
      const sinal = ajuste > 0 ? "+" : "";
      badgeAjusteEl.textContent = `Ajuste demanda: ${sinal}${ajuste}%`;
      badgeAjusteEl.classList.remove("d-none");
    } else {
      badgeAjusteEl.classList.add("d-none");
    }
  }
}

function iniciarCronometroReserva() {
  const timerEl = document.getElementById("timer-reserva");
  if (!timerEl) return;

  setInterval(()=>{
    const left=Math.max(0,Math.ceil((window.apReservationEnd-Date.now())/1000));
    window.ArenaPassState.tempoRestante=left;
    const text=String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0');
    timerEl.textContent=text;const checkout=document.getElementById('ap-checkout-timer');if(checkout)checkout.textContent=text;
    if(window.apReservationEnd&&left===0)window.apExpireCart?.();
    let expired=false;for(const [id,r] of Object.entries(apPromos)){if(r.end<=Date.now()&&!r.expired){r.expired=true;expired=true;}}if(expired){apSavePromos();window.apRefreshPromo?.();}
  },250);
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