window.ArenaPassState = window.ArenaPassState || {
    partidaAtualId: 'palmeiras-corinthians',
    percentualAjuste: 0,
    tempoReservaMinutos: 5,
    partidas: {
        'palmeiras-corinthians': {
            id: 'palmeiras-corinthians',
            nome: 'Palmeiras × Corinthians',
            local: 'Allianz Parque • Domingo, 16:00',
            arena: 'Allianz Parque',
            demanda: 'Alta demanda',
            ocupacao: 72,
            vendidos: 18450,
            capacidadeTotal: 25625,
            tendencia: '+14% hoje',
            setores: [
                { nome: 'Cadeira inferior', precoBase: 120, capacidade: 8000, vendidos: 5800 },
                { nome: 'Arquibancada', precoBase: 80, capacidade: 12000, vendidos: 8900 },
                { nome: 'Cadeira superior', precoBase: 160, capacidade: 5625, vendidos: 3750 }
            ]
        },
        'saopaulo-santos': {
            id: 'saopaulo-santos',
            nome: 'São Paulo × Santos',
            local: 'MorumBIS • Quarta-feira, 21:30',
            arena: 'MorumBIS',
            demanda: 'Demanda moderada',
            ocupacao: 58,
            vendidos: 14500,
            capacidadeTotal: 25000,
            tendencia: '+8% hoje',
            setores: [
                { nome: 'Cadeira inferior', precoBase: 120, capacidade: 8000, vendidos: 4600 },
                { nome: 'Arquibancada', precoBase: 80, capacidade: 11500, vendidos: 6800 },
                { nome: 'Cadeira superior', precoBase: 160, capacidade: 5500, vendidos: 3100 }
            ]
        },
        'corinthians-saopaulo': {
            id: 'corinthians-saopaulo',
            nome: 'Corinthians × São Paulo',
            local: 'Neo Química Arena • Domingo, 18:30',
            arena: 'Neo Química Arena',
            demanda: 'Alta demanda',
            ocupacao: 76,
            vendidos: 19760,
            capacidadeTotal: 26000,
            tendencia: '+18% hoje',
            setores: [
                { nome: 'Cadeira inferior', precoBase: 120, capacidade: 8500, vendidos: 6500 },
                { nome: 'Arquibancada', precoBase: 80, capacidade: 12000, vendidos: 9260 },
                { nome: 'Cadeira superior', precoBase: 160, capacidade: 5500, vendidos: 4000 }
            ]
        },
        'pontepreta-guarani': {
            id: 'pontepreta-guarani',
            nome: 'Ponte Preta × Guarani',
            local: 'Moisés Lucarelli • Sábado, 19:00',
            arena: 'Moisés Lucarelli',
            demanda: 'Demanda moderada',
            ocupacao: 45,
            vendidos: 5180,
            capacidadeTotal: 11500,
            tendencia: '+5% hoje',
            setores: [
                { nome: 'Cadeira inferior', precoBase: 120, capacidade: 3500, vendidos: 1580 },
                { nome: 'Arquibancada', precoBase: 80, capacidade: 5500, vendidos: 2500 },
                { nome: 'Cadeira superior', precoBase: 160, capacidade: 2500, vendidos: 1100 }
            ]
        },
        'novorizontino-mirassol': {
            id: 'novorizontino-mirassol',
            nome: 'Novorizontino × Mirassol',
            local: 'Jorge Ismael de Biasi • Sábado, 16:00',
            arena: 'Jorge Ismael de Biasi',
            demanda: 'Baixa procura',
            ocupacao: 32,
            vendidos: 3200,
            capacidadeTotal: 10000,
            tendencia: '+3% hoje',
            setores: [
                { nome: 'Cadeira inferior', precoBase: 120, capacidade: 3000, vendidos: 960 },
                { nome: 'Arquibancada', precoBase: 80, capacidade: 5000, vendidos: 1640 },
                { nome: 'Cadeira superior', precoBase: 160, capacidade: 2000, vendidos: 600 }
            ]
        },
        'ituano-saobernardo': {
            id: 'ituano-saobernardo',
            nome: 'Ituano × São Bernardo',
            local: 'Novelli Júnior • Quinta-feira, 19:30',
            arena: 'Novelli Júnior',
            demanda: 'Baixa procura',
            ocupacao: 28,
            vendidos: 2800,
            capacidadeTotal: 10000,
            tendencia: '+2% hoje',
            setores: [
                { nome: 'Cadeira inferior', precoBase: 120, capacidade: 3000, vendidos: 840 },
                { nome: 'Arquibancada', precoBase: 80, capacidade: 5000, vendidos: 1460 },
                { nome: 'Cadeira superior', precoBase: 160, capacidade: 2000, vendidos: 500 }
            ]
        }
    }
};

(function () {
    let segundosRestantes = 299;
    let intervaloTimer = null;

    function formatarMoeda(valor) {
        return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    }

    function atualizarOpcoesSetores() {
        const selectSetor = document.getElementById('select-setor');
        if (!selectSetor) return;

        const ajuste = window.ArenaPassState.percentualAjuste || 0;
        const fator = 1 + ajuste / 100;
        const indiceAtual = selectSetor.selectedIndex;

        const opcoesBase = [
            { valor: '120', nome: 'Cadeira inferior', base: 120 },
            { valor: '80', nome: 'Arquibancada', base: 80 },
            { valor: '160', nome: 'Cadeira superior', base: 160 }
        ];

        opcoesBase.forEach((item, i) => {
            const option = selectSetor.options[i + 1];
            if (option) {
                const precoAtual = item.base * fator;
                option.value = String(item.base);
                option.textContent = `${item.nome} — ${formatarMoeda(precoAtual)}`;
            }
        });

        selectSetor.selectedIndex = indiceAtual;
    }

    window.atualizarTotalTorcedor = function () {
        atualizarOpcoesSetores();
    };

    window.selecionarPartidaArenaPass = function (partidaId) {
        const partida = window.ArenaPassState.partidas[partidaId];
        if (!partida) return;

        window.ArenaPassState.partidaAtualId = partidaId;

        const nomeEl = document.getElementById('nome-partida-atual');
        const localEl = document.getElementById('local-partida-atual');
        const badgeEl = document.getElementById('torcedor-demand-badge');
        const selectGestor = document.getElementById('select-partida-gestor');

        if (nomeEl) nomeEl.textContent = partida.nome;
        if (localEl) localEl.textContent = partida.local;
        if (badgeEl) {
            badgeEl.innerHTML = `<i class="bi bi-fire me-1"></i> ${partida.demanda}`;
        }
        if (selectGestor) {
            selectGestor.value = partidaId;
        }
        if (typeof window.sincronizarPainelGestor === 'function') {
            window.sincronizarPainelGestor(partidaId);
        }

        reiniciarCronometroReserva();
        atualizarOpcoesSetores();
    };

    function reiniciarCronometroReserva() {
        const minutos = window.ArenaPassState.tempoReservaMinutos || 5;
        segundosRestantes = minutos * 60 - 1;
        const textoValidade = document.getElementById('texto-validade-reserva');
        if (textoValidade) {
            textoValidade.textContent = `Válido por ${minutos} ${minutos === 1 ? 'minuto' : 'minutos'}`;
        }
    }

    function iniciarCronometro() {
        if (intervaloTimer) clearInterval(intervaloTimer);
        intervaloTimer = setInterval(() => {
            const timerEl = document.getElementById('timer-reserva');
            if (!timerEl) return;

            if (segundosRestantes <= 0) {
                reiniciarCronometroReserva();
            } else {
                segundosRestantes -= 1;
            }

            const min = String(Math.floor(segundosRestantes / 60)).padStart(2, '0');
            const seg = String(segundosRestantes % 60).padStart(2, '0');
            timerEl.textContent = `${min}:${seg}`;
        }, 1000);
    }

    document.addEventListener('DOMContentLoaded', () => {
        atualizarOpcoesSetores();
        iniciarCronometro();
    });
})();