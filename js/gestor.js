document.addEventListener("DOMContentLoaded", () => {
  const selectPartidaGestor = document.getElementById("select-partida-gestor");
  const selectAjuste = document.getElementById("select-ajuste-demanda");
  const boxConfirmacao = document.getElementById("box-confirmacao-gestor");
  const textoConfirmacao = document.getElementById("texto-confirmacao-gestor");
  const btnVoltar = document.getElementById("btn-voltar-ajuste");
  const btnConfirmar = document.getElementById("btn-confirmar-ajuste");
  const alertaSucesso = document.getElementById("alerta-sucesso-gestor");
  const textoSucesso = document.getElementById("texto-sucesso-gestor");
  const btnSalvarConfig = document.getElementById("btn-salvar-config");

  let ajustePendente = 0;

  function atualizarTabelaRelatorios(partida) {
    const corpoTabela = document.getElementById("corpo-tabela-relatorios");
    const rodapeTabela = document.getElementById("rodape-tabela-relatorios");
    const subtitulo = document.getElementById("relatorio-subtitulo-partida");
    const badgeAjuste = document.getElementById("relatorio-badge-ajuste");

    if (!corpoTabela || !partida) return;

    const fator = 1 + (partida.ajuste || 0) / 100;

    if (subtitulo) {
      subtitulo.textContent = `Partida: ${partida.nome} • ${partida.local}`;
    }
    if (badgeAjuste) {
      const sinal = partida.ajuste > 0 ? "+" : "";
      badgeAjuste.textContent =
        partida.ajuste === 0
          ? "Preço base (0%)"
          : `Ajuste dinâmico ativo: ${sinal}${partida.ajuste}%`;
    }

    const capArq = Math.round(partida.capacidadeTotal * 0.47);
    const capInf = Math.round(partida.capacidadeTotal * 0.31);
    const capSup = partida.capacidadeTotal - capArq - capInf;

    const vendArq = Math.min(capArq, Math.round(partida.vendidos * 0.52));
    const vendInf = Math.min(capInf, Math.round(partida.vendidos * 0.32));
    const vendSup = partida.vendidos - vendArq - vendInf;

    const setores = [
      { nome: "Arquibancada", capacidade: capArq, vendidos: vendArq, precoBase: 80 },
      { nome: "Cadeira inferior", capacidade: capInf, vendidos: vendInf, precoBase: 120 },
      { nome: "Cadeira superior", capacidade: capSup, vendidos: vendSup, precoBase: 160 }
    ];

    renderOverview(partida, setores);
    let receitaTotal = 0;

    corpoTabela.innerHTML = setores
      .map((s) => {
        const ocupSetor = Math.round((s.vendidos / s.capacidade) * 100);
        const precoFinal = apPrice(ArenaPassState.partidaAtualId,s.precoBase);
        const receitaSetor = s.vendidos * precoFinal;
        receitaTotal += receitaSetor;

        let corBadge = "bg-info text-dark";
        if (ocupSetor >= 75) corBadge = "bg-success";
        else if (ocupSetor >= 50) corBadge = "bg-warning text-dark";
        else corBadge = "bg-secondary";

        return `
          <tr>
            <td>${s.nome}</td>
            <td>${s.capacidade.toLocaleString("pt-BR")}</td>
            <td>${s.vendidos.toLocaleString("pt-BR")}</td>
            <td><span class="badge ${corBadge}">${ocupSetor}%</span></td>
            <td>${precoFinal.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</td>
            <td>${receitaSetor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</td>
          </tr>
        `;
      })
      .join("");

    if (rodapeTabela) {
      const ocupacaoGeral = Math.round((partida.vendidos / partida.capacidadeTotal) * 100);
      rodapeTabela.innerHTML = `
        <tr>
          <td>Total da Arena</td>
          <td>${partida.capacidadeTotal.toLocaleString("pt-BR")}</td>
          <td>${partida.vendidos.toLocaleString("pt-BR")}</td>
          <td>${ocupacaoGeral}%</td>
          <td>—</td>
          <td>${receitaTotal.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</td>
        </tr>
      `;
    }
  }

  const br=n=>n.toLocaleString('pt-BR');
  const money=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
  const put=(id,html)=>{const e=document.getElementById(id);if(e)e.innerHTML=html;};
  const track=v=>`<div class="ap-g-track" role="progressbar" aria-label="Percentual" aria-valuenow="${v}" aria-valuemin="0" aria-valuemax="100"><span style="width:${v}%"></span></div>`;
  function renderOverview(p,setores){
    const cap=p.capacidadeTotal, sold=p.vendidos, occ=Math.round(100*sold/cap), goal=Math.ceil(cap*.8), missing=Math.max(0,goal-sold), revenue=setores.reduce((a,s)=>a+s.vendidos*apPrice(ArenaPassState.partidaAtualId,s.precoBase),0);
    put('ap-g-kpis',[['Ingressos vendidos',br(sold),'Total acumulado'],['Disponíveis',br(cap-sold),'Capacidade comercial: '+br(cap)],['Ocupação atual',occ+'%','Meta operacional: 80%'],['Receita estimada',money(revenue),'Vendidos × preço vigente']].map(([n,v,d])=>`<section class="ap-g-card"><span class="ap-g-label">${n}</span><strong class="ap-g-value">${v}</strong><small class="text-muted">${d}</small></section>`).join(''));
    put('ap-g-goal',`<p><strong>${br(sold)} / ${br(goal)}</strong> ingressos para a meta</p>${track(Math.min(100,Math.round(sold/goal*100)))}<p class="small mt-2 mb-0">${missing?'Faltam '+br(missing)+' ingressos para atingir 80%.':'Meta atingida.'}</p>`);
    put('ap-g-distribution',`<p><strong>${occ}% vendidos</strong> · ${100-occ}% disponíveis</p>${track(occ)}<p class="small mt-2 mb-0">${br(cap)} ingressos de capacidade comercial simulada.</p>`);
    put('ap-g-chart',`<div class="ap-g-chart">${[.28,.42,.57,.71,.88,1].map((f,i)=>{let n=Math.round(sold*f);return `<div><small>${br(n)}</small><div class="ap-g-bar"><span style="height:${f*100}%"></span></div><small>${i===5?'Hoje':'D−'+(5-i)}</small></div>`}).join('')}</div><p class="small text-muted mt-2 mb-0">D−5 a hoje · cada coluna mostra o total acumulado de ingressos.</p>`);
    put('ap-g-action',missing?'A ocupação está abaixo da meta. Consulte os setores menos ocupados e avalie uma promoção.':'A meta de ocupação foi atingida. Avalie a demanda e preserve os limites de preço.');
    put('ap-g-sectors',`<div class="ap-g-grid-two">${setores.map(s=>{let v=Math.round(100*s.vendidos/s.capacidade);return `<section class="ap-g-card"><h3>${s.nome}</h3><strong class="ap-g-value">${v}%</strong>${track(v)}<p class="small mt-2 mb-0">${br(s.vendidos)} vendidos de ${br(s.capacidade)} · ${br(s.capacidade-s.vendidos)} disponíveis</p><p class="small mb-0">Preço vigente: ${money(apPrice(ArenaPassState.partidaAtualId,s.precoBase))}</p></section>`}).join('')}</div>`);
    renderPrice(p);
  }
  function renderPrice(p){if(!p)return;const next=Number(selectAjuste.value);put('ap-g-price',`<div class="table-responsive"><table class="table align-middle"><thead><tr><th>Setor</th><th>Base</th><th>Mínimo permitido</th><th>Máximo permitido</th><th>Vigente</th><th>Simulado</th></tr></thead><tbody>${[['Arquibancada',80],['Cadeira inferior',120],['Cadeira superior',160]].map(([n,b])=>`<tr><td>${n}</td><td>${money(b)}</td><td>${money(apPriceBounds(ArenaPassState.partidaAtualId,b).min)}</td><td>${money(apPriceBounds(ArenaPassState.partidaAtualId,b).max)}</td><td>${money(apPrice(ArenaPassState.partidaAtualId,b))}</td><td class="fw-semibold">${money(b*(1+next/100))}</td></tr>`).join('')}</tbody></table></div>`)}
  document.querySelectorAll('[data-g-jump]').forEach(b=>b.addEventListener('click',()=>document.querySelector('#abas-gestor [data-aba="'+b.dataset.gJump+'"]').click()));
  document.getElementById('ap-g-export').addEventListener('click',()=>{if(!window.apManagerAllowed?.()||!window.apCanManage?.(window.ArenaPassState.partidaAtualId))return;const rows=[['Setor','Capacidade','Vendidos','Ocupação','Preço vigente','Receita estimada'],...Array.from(document.querySelectorAll('#corpo-tabela-relatorios tr,#rodape-tabela-relatorios tr')).map(r=>Array.from(r.cells).map(c=>c.textContent.trim()))];const csv=rows.map(r=>r.map(c=>'"'+c.replaceAll('"','""')+'"').join(';')).join('\r\n');const u=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=u;a.download='arenapass-relatorio-simulado.csv';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);});
  window.sincronizarPainelGestor = function (partidaId) {
    const partida = window.ArenaPassState && window.ArenaPassState.partidas[partidaId];
    if (!partida || !window.apManagerAllowed?.() || !window.apCanManage?.(partidaId)) return;

    if (selectPartidaGestor) selectPartidaGestor.value = partidaId;
    if (selectAjuste) selectAjuste.value = String(partida.ajuste || 0);

    const teto=partida.tetoMaximo||30;
    document.getElementById('config-teto-variacao').value=String(teto);
    document.getElementById('config-tempo-reserva').value=String(partida.reservaMinutos||10);
    document.getElementById('badge-teto-gestor').textContent=`Limite de ajuste: ±${teto}%`;
    document.getElementById('texto-prevencao-erros').textContent=`Prevenção de erros ativa: ajustes limitados a ±${teto}%.`;
    Array.from(selectAjuste.options).forEach(o=>o.disabled=Math.abs(Number(o.value))>teto);
    const kpiOcupacao = document.getElementById("kpi-ocupacao");
    const kpiBadgeStatus = document.getElementById("kpi-badge-status");
    const kpiVendidos = document.getElementById("kpi-vendidos");
    const kpiTendencia = document.getElementById("kpi-tendencia");

    if (kpiOcupacao) {
      kpiOcupacao.textContent = `${partida.ocupacao}%`;
      kpiOcupacao.className = `display-6 fw-bold text-${partida.ocupacao >= 80 ? "success" : "primary"}`;
    }
    if (kpiBadgeStatus) {
      kpiBadgeStatus.textContent = partida.statusOcupacao;
      kpiBadgeStatus.className = `badge bg-${partida.corOcupacao}-subtle text-${partida.corOcupacao}`;
    }
    if (kpiVendidos) {
      kpiVendidos.textContent = partida.vendidos.toLocaleString("pt-BR");
    }
    if (kpiTendencia) {
      kpiTendencia.textContent = partida.tendencia;
    }

    if (boxConfirmacao) boxConfirmacao.classList.add("d-none");
    if (alertaSucesso) alertaSucesso.classList.add("d-none");

    atualizarTabelaRelatorios(partida);renderPromo();
  };

  if (selectPartidaGestor) {
    selectPartidaGestor.addEventListener("change", () => {
      const idSelecionado = selectPartidaGestor.value;
      if (typeof window.selecionarPartidaArenaPass === "function") {
        window.selecionarPartidaArenaPass(idSelecionado);
      }
    });
  }

  if (!selectAjuste) return;

  selectAjuste.addEventListener("change", async () => {
    if (!window.apManagerAllowed?.() || !window.apCanManage?.(window.ArenaPassState.partidaAtualId)) return;
    const novoValor = parseInt(selectAjuste.value, 10);
    const teto = (window.ArenaPassState && window.ArenaPassState.tetoMaximo) || 30;

    if (Math.abs(novoValor) > teto) return;

    if(novoValor<0){document.getElementById('ap-promo-discount').value=String(-novoValor);selectAjuste.value=String(ArenaPassState.partidas[ArenaPassState.partidaAtualId].ajuste);renderPromo();document.getElementById('ap-promo-discount').focus();return;}
    ajustePendente = novoValor;
    renderPrice(window.ArenaPassState.partidas[window.ArenaPassState.partidaAtualId]);
    alertaSucesso.classList.add("d-none");

    const checkConfirmacao = document.getElementById("check-confirmacao-obrigatoria");
    if (checkConfirmacao && !checkConfirmacao.checked) {
      aplicarAjusteConfirmado();
      return;
    }

    const partidaAtual = window.ArenaPassState.partidas[window.ArenaPassState.partidaAtualId];
    const sinal = novoValor > 0 ? "+" : "";
    textoConfirmacao.textContent = `Aplicar ajuste de ${sinal}${novoValor}% para ${partidaAtual.nome}.`;
    if(await apConfirm(textoConfirmacao.textContent, "Confirmar reajuste")) aplicarAjusteConfirmado(); else btnVoltar.click();
  });

  btnVoltar.addEventListener("click", () => {
    selectAjuste.value = String(window.ArenaPassState.percentualAjuste);
    boxConfirmacao.classList.add("d-none");
    renderPrice(window.ArenaPassState.partidas[window.ArenaPassState.partidaAtualId]);
  });

  function aplicarAjusteConfirmado() {
    if (!window.apManagerAllowed?.() || !window.apCanManage?.(window.ArenaPassState.partidaAtualId)) return;
    if (Math.abs(ajustePendente) > window.ArenaPassState.tetoMaximo) return;
    const idAtual = window.ArenaPassState.partidaAtualId;
    const partidaAtual = window.ArenaPassState.partidas[idAtual];

    if(ajustePendente<0)return;
    if(![80,120,160].every(b=>apWithinBounds(idAtual,b,b*(1+ajustePendente/100)))){apAlert("Preço fora dos limites comerciais do setor.");return;}
    if(apPromo(idAtual)){apAlert('Encerre a promoção ativa antes de alterar o preço regular.');return;}
    window.ArenaPassState.percentualAjuste = ajustePendente;
    if (partidaAtual) {
      partidaAtual.ajuste = ajustePendente;
    }

    boxConfirmacao.classList.add("d-none");

    const sinal = ajustePendente > 0 ? "+" : "";
    textoSucesso.textContent = `Ajuste de ${sinal}${ajustePendente}% confirmado para ${partidaAtual.nome}! Preços atualizados na Visão do Torcedor.`;
    apAlert(textoSucesso.textContent,"Preço atualizado","success");

    atualizarTabelaRelatorios(partidaAtual);
    window.apRefreshPromo?.();

    if (typeof atualizarTotalTorcedor === "function") {
      atualizarTotalTorcedor();
    }
  }

  window.apApplyPrice = (id, ajuste) => { if (!window.apManagerAllowed?.() || !window.apCanManage?.(id) || !Number.isFinite(ajuste) || id !== window.ArenaPassState.partidaAtualId || Math.abs(ajuste)>window.ArenaPassState.tetoMaximo) return; if(ajuste<0||apPromo(id)||![80,120,160].every(b=>apWithinBounds(id,b,b*(1+ajuste/100))))return false; ajustePendente=ajuste; selectAjuste.value=String(ajuste); aplicarAjusteConfirmado();return true; };
  btnConfirmar.addEventListener("click", aplicarAjusteConfirmado);

  if (btnSalvarConfig) {
    btnSalvarConfig.addEventListener("click", async () => {
      if (!window.apManagerAllowed?.() || !window.apCanManage?.(window.ArenaPassState.partidaAtualId)) return;
      const novoTeto = parseInt(document.getElementById("config-teto-variacao").value, 10) || 30;
      const field=document.getElementById("config-tempo-reserva"); if(!field.reportValidity())return;
      const minutos = Number(field.value);

      if(apPromo(window.ArenaPassState.partidaAtualId)){apAlert("Encerre a promoção antes de alterar os limites.");return;}
      if(Math.abs(window.ArenaPassState.partidas[window.ArenaPassState.partidaAtualId].ajuste)>novoTeto){apAlert("Há preços vigentes acima do novo limite. Ajuste-os na aba Precificação antes de salvar.");return;}
      if(!await apConfirm("Deseja salvar os limites de preço e o tempo de reserva?"))return;
      window.ArenaPassState.partidas[window.ArenaPassState.partidaAtualId].tetoMaximo=novoTeto;
      window.ArenaPassState.partidas[window.ArenaPassState.partidaAtualId].reservaMinutos=minutos;
      window.ArenaPassState.tetoMaximo = novoTeto;
      window.ArenaPassState.tempoRestante = minutos * 60 - 1;

      const textoValidade = document.getElementById("texto-validade-reserva");
      if (textoValidade) {
        textoValidade.textContent = `Válido por ${minutos} minuto${minutos > 1 ? "s" : ""}`;
      }

      const badgeTeto = document.getElementById("badge-teto-gestor");
      const textoPrevencao = document.getElementById("texto-prevencao-erros");
      if (badgeTeto) badgeTeto.textContent = `Limite de ajuste: ±${novoTeto}%`;
      if (textoPrevencao) {
        textoPrevencao.innerHTML = `<i class="bi bi-shield-check text-success me-1"></i>Prevenção de erros ativa: ajustes limitados a ±${novoTeto}%.`;
      }

      Array.from(selectAjuste.options).forEach((opt) => {
        const val = Math.abs(parseInt(opt.value, 10));
        opt.disabled = val > novoTeto;
      });

      const idAtual = window.ArenaPassState.partidaAtualId;
      const partidaAtual = window.ArenaPassState.partidas[idAtual];
      if (partidaAtual && Math.abs(partidaAtual.ajuste) > novoTeto) {

        partidaAtual.ajuste = 0;
        window.ArenaPassState.percentualAjuste = 0;
        selectAjuste.value = "0";
        atualizarTabelaRelatorios(partidaAtual);
        if (typeof atualizarTotalTorcedor === "function") atualizarTotalTorcedor();
      }

      renderPrice(partidaAtual);renderPromo();
      const msg = document.getElementById("msg-config-salva");
      if (msg) {
        apAlert("Configurações salvas com sucesso.","Configurações","success");
      }
    });
  }

  const el=id=>document.getElementById(id);
  function promoEnd(){const h=el('ap-promo-hours').value;return h==='custom'?Date.parse(el('ap-promo-end').value+'-03:00'):Date.now()+Number(h)*3600000;}
  function renderPromo(){const id=ArenaPassState.partidaAtualId;if(!window.apManagerAllowed?.()||!window.apCanManage?.(id))return;const r=apPromo(id),p=ArenaPassState.partidas[id],d=Number(el('ap-promo-discount').value),sector=el('ap-promo-sector').value;el('ap-promo-custom').hidden=el('ap-promo-hours').value!=='custom';el('ap-promo-stop').hidden=!r;el('ap-promo-status').textContent=r?`Promoção ativa: ${r.discount}% • ${r.sector==='all'?'Todos os setores':({'80':'Arquibancada','120':'Cadeira inferior','160':'Cadeira superior'})[r.sector]} • Até ${apDate(r.end)}`:'Nenhuma promoção ativa.';el('ap-promo-preview').innerHTML=[['Arquibancada',80],['Cadeira inferior',120],['Cadeira superior',160]].filter(([n,b])=>sector==='all'||Number(sector)===b).map(([n,b])=>`${n}: <s>${money(apRegular(id,b))}</s> → <strong>${money(apRegular(id,b)*(1-d/100))}</strong>`).join('<br>');}
  ['ap-promo-hours','ap-promo-end','ap-promo-sector','ap-promo-discount'].forEach(id=>el(id).addEventListener('input',renderPromo));
  el('ap-promo-publish').onclick=async()=>{const id=ArenaPassState.partidaAtualId;if(!el('ap-promo-discount').reportValidity())return;const end=promoEnd();if(!Number.isFinite(end)||end<=Date.now()){apAlert('Informe uma data de encerramento futura.');return;}if(!await apConfirm('Publicar promoção até '+apDate(end)+'?'))return;if(!apCreatePromo(id,Number(el('ap-promo-discount').value),el('ap-promo-sector').value,end))apAlert('Desconto inválido, preço fora dos limites do setor ou sem autorização.');};
  el('ap-promo-stop').onclick=async()=>{if(await apConfirm('Encerrar promoção? Reservas existentes continuam válidas.'))apEndPromo(ArenaPassState.partidaAtualId);};
  window.apRenderPromo=renderPromo;
  window.sincronizarPainelGestor(window.ArenaPassState.partidaAtualId);
});