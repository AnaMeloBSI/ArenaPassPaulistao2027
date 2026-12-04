(function () {
    let ajustePendente = null;

    function formatarMoeda(valor) {
        return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    }

    function renderizarTabelaRelatorios(partida) {
        const corpo = document.getElementById('corpo-tabela-relatorios');
        const rodape = document.getElementById('rodape-tabela-relatorios');
        const subtitulo = document.getElementById('relatorio-subtitulo-partida');
        const badgeAjuste = document.getElementById('relatorio-badge-ajuste');

        if (!corpo || !rodape || !partida) return;

        const ajuste = window.ArenaPassState.percentualAjuste || 0;
        const fator = 1 + ajuste / 100;

        if (subtitulo) {
            subtitulo.textContent = `Partida: ${partida.nome} • ${partida.arena}`;
        }
        if (badgeAjuste) {
            if (ajuste === 0) {
                badgeAjuste.textContent = 'Preço base (0%)';
            } else {
                const sinal = ajuste > 0 ? '+' : '';
                badgeAjuste.textContent = `Ajuste aplicado (${sinal}${ajuste}%)`;
            }
        }

        let totalCap = 0;
        let totalVend = 0;
        let totalReceita = 0;

        corpo.innerHTML = partida.setores.map((setor) => {
            const pct = Math.round((setor.vendidos / setor.capacidade) * 100);
            const valorUnitario = setor.precoBase * fator;
            const receita = setor.vendidos * valorUnitario;

            totalCap += setor.capacidade;
            totalVend += setor.vendidos;
            totalReceita += receita;

            let badgeClasse = 'bg-secondary';
            if (pct >= 75) badgeClasse = 'bg-success';
            else if (pct >= 50) badgeClasse = 'bg-warning text-dark';

            return `
                <tr>
                    <td class="fw-semibold">${setor.nome}</td>
                    <td>${setor.capacidade.toLocaleString('pt-BR')}</td>
                    <td>${setor.vendidos.toLocaleString('pt-BR')}</td>
                    <td><span class="badge ${badgeClasse}">${pct}%</span></td>
                    <td>${formatarMoeda(valorUnitario)}</td>
                    <td class="fw-semibold">${formatarMoeda(receita)}</td>
                </tr>
            `;
        }).join('');

        const ocupacaoGeral = Math.round((totalVend / totalCap) * 100);
        rodape.innerHTML = `
            <tr>
                <td>Total Geral</td>
                <td>${totalCap.toLocaleString('pt-BR')}</td>
                <td>${totalVend.toLocaleString('pt-BR')}</td>
                <td>${ocupacaoGeral}%</td>
                <td>—</td>
                <td>${formatarMoeda(totalReceita)}</td>
            </tr>
        `;
    }

    window.sincronizarPainelGestor = function (partidaId) {
        const id = partidaId || window.ArenaPassState.partidaAtualId;
        const partida = window.ArenaPassState.partidas[id];
        if (!partida) return;

        window.ArenaPassState.partidaAtualId = id;

        const kpiOcupacao = document.getElementById('kpi-ocupacao');
        const kpiBadge = document.getElementById('kpi-badge-status');
        const kpiVendidos = document.getElementById('kpi-vendidos');
        const kpiTendencia = document.getElementById('kpi-tendencia');

        if (kpiOcupacao) {
            kpiOcupacao.textContent = `${partida.ocupacao}%`;
            kpiOcupacao.className = 'display-6 fw-bold ' + (
                partida.ocupacao >= 70 ? 'text-danger' :
                partida.ocupacao >= 45 ? 'text-warning' : 'text-primary'
            );
        }

        if (kpiBadge) {
            if (partida.ocupacao >= 70) {
                kpiBadge.className = 'badge bg-danger-subtle text-danger';
                kpiBadge.textContent = 'Alta';
            } else if (partida.ocupacao >= 45) {
                kpiBadge.className = 'badge bg-warning-subtle text-warning';
                kpiBadge.textContent = 'Moderada';
            } else {
                kpiBadge.className = 'badge bg-primary-subtle text-primary';
                kpiBadge.textContent = 'Baixa';
            }
        }

        if (kpiVendidos) kpiVendidos.textContent = partida.vendidos.toLocaleString('pt-BR');
        if (kpiTendencia) kpiTendencia.textContent = partida.tendencia;

        renderizarTabelaRelatorios(partida);
    };

    function aplicarAjusteConfirmado(novoPercentual) {
        window.ArenaPassState.percentualAjuste = novoPercentual;

        if (typeof window.atualizarTotalTorcedor === 'function') {
            window.atualizarTotalTorcedor();
        }
        window.sincronizarPainelGestor(window.ArenaPassState.partidaAtualId);

        const alertaSucesso = document.getElementById('alerta-sucesso-gestor');
        const textoSucesso = document.getElementById('texto-sucesso-gestor');
        if (alertaSucesso && textoSucesso) {
            const sinal = novoPercentual > 0 ? '+' : '';
            textoSucesso.textContent = `Ajuste de ${sinal}${novoPercentual}% aplicado com sucesso e sincronizado com a Visão do Torcedor!`;
            alertaSucesso.classList.remove('d-none');
            setTimeout(() => alertaSucesso.classList.add('d-none'), 4000);
        }
    }

    document.addEventListener('DOMContentLoaded', () => {
        const selectPartida = document.getElementById('select-partida-gestor');
        const selectAjuste = document.getElementById('select-ajuste-demanda');
        const boxConfirmacao = document.getElementById('box-confirmacao-gestor');
        const textoConfirmacao = document.getElementById('texto-confirmacao-gestor');
        const btnConfirmar = document.getElementById('btn-confirmar-ajuste');
        const btnVoltar = document.getElementById('btn-voltar-ajuste');
        const btnSalvarConfig = document.getElementById('btn-salvar-config');

        if (selectPartida) {
            selectPartida.addEventListener('change', () => {
                window.sincronizarPainelGestor(selectPartida.value);
            });
        }

        if (selectAjuste) {
            selectAjuste.addEventListener('change', () => {
                const valor = parseInt(selectAjuste.value, 10) || 0;
                const exigirConfirmacao = document.getElementById('check-confirmacao-obrigatoria')?.checked;

                if (exigirConfirmacao && valor !== 0) {
                    ajustePendente = valor;
                    const sinal = valor > 0 ? '+' : '';
                    if (textoConfirmacao) {
                        textoConfirmacao.textContent = `Aplicar ajuste de ${sinal}${valor}% por demanda na partida selecionada?`;
                    }
                    boxConfirmacao?.classList.remove('d-none');
                } else {
                    boxConfirmacao?.classList.add('d-none');
                    aplicarAjusteConfirmado(valor);
                }
            });
        }

        if (btnConfirmar) {
            btnConfirmar.addEventListener('click', () => {
                if (ajustePendente !== null) {
                    aplicarAjusteConfirmado(ajustePendente);
                    ajustePendente = null;
                }
                boxConfirmacao?.classList.add('d-none');
            });
        }

        if (btnVoltar) {
            btnVoltar.addEventListener('click', () => {
                ajustePendente = null;
                if (selectAjuste) {
                    selectAjuste.value = String(window.ArenaPassState.percentualAjuste || 0);
                }
                boxConfirmacao?.classList.add('d-none');
            });
        }

        if (btnSalvarConfig) {
            btnSalvarConfig.addEventListener('click', () => {
                const teto = parseInt(document.getElementById('config-teto-variacao')?.value, 10) || 30;
                const tempo = parseInt(document.getElementById('config-tempo-reserva')?.value, 10) || 5;

                window.ArenaPassState.tempoReservaMinutos = tempo;

                const badgeTeto = document.getElementById('badge-teto-gestor');
                const textoPrev = document.getElementById('texto-prevencao-erros');
                if (badgeTeto) badgeTeto.textContent = `Limite de ajuste: ±${teto}%`;
                if (textoPrev) {
                    textoPrev.innerHTML = `<i class="bi bi-shield-check text-success me-1"></i>Prevenção de erros ativa: ajustes limitados a ±${teto}%.`;
                }

                if (selectAjuste) {
                    Array.from(selectAjuste.options).forEach((opt) => {
                        const val = Math.abs(parseInt(opt.value, 10) || 0);
                        opt.disabled = val > teto;
                    });
                }

                const msgSalva = document.getElementById('msg-config-salva');
                if (msgSalva) {
                    msgSalva.classList.remove('d-none');
                    setTimeout(() => msgSalva.classList.add('d-none'), 3000);
                }
            });
        }

        window.sincronizarPainelGestor(window.ArenaPassState.partidaAtualId);
    });
})();