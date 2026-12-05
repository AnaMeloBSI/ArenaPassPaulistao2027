# ArenaPass — Paulistão 2027

<p align="center">
Sistema web de precificação dinâmica e gestão de ocupação de arenas desenvolvido para o Campeonato Paulista de Futebol 2027.
</p>

---

## Sobre o Projeto
Este projeto tem como objetivo otimizar a gestão da ocupação das arenas esportivas e modernizar a venda de ingressos no Paulistão 2027, ajustando os valores dos bilhetes de acordo com a demanda das partidas e oferecendo uma interface intuitiva, transparente e acessível tanto para torcedores quanto para gestores de clubes.

A interface atual (Versão 2) foi refinada a partir de uma Avaliação Heurística baseada nos princípios de usabilidade de Nielsen, corrigindo problemas de sobrecarga visual, perda de sessão, transparência na variação de preços e prevenção de erros administrativos.

---

## Funcionalidades

### Visão do Torcedor
- Visualização rápida das partidas e indicadores de demanda simulados (ex.: *Alta demanda*)
- Seleção simplificada de setores do estádio e quantidade de ingressos
- Trava visual de preço com cronômetro regressivo de 5 minutos (*Preço reservado*)
- Fluxo contínuo de compra com sessão ativa e cálculo automático do valor total

### Visão do Gestor
- Painel analítico com taxa de ocupação da arena, total de ingressos vendidos e gráfico de evolução
- Configuração de regras de ajuste por demanda com limite máximo de segurança (30%)
- Janela de confirmação preventiva antes de aplicar alterações nos preços

---

## Tecnologias Utilizadas

- HTML5  
- CSS3  
- Bootstrap 5  
- JavaScript  
- Git e GitHub  

---

## Desenvolvedores

- Ana Clara de Melo Oliveira  
- Erik Filipe Rodrigues Pereira  
- Kelley dos Santos Filgueiras  
- Maisa Pinheiro Ferreira  
- Maria Eloísa Melo Lopes  

---

## Objetivo
Projeto acadêmico desenvolvido na disciplina de **Interface Homem-Máquina** (Bacharelado em Sistemas de Informação — IFNMG Campus Januária), ministrada pelo Prof. Felipe Augusto Oliveira Mota, aplicando na prática conceitos de UI/UX, Avaliação Heurística e Testes de Usabilidade.

---

## Status
Em desenvolvimento

## Versão 3 — Home e portal institucional

- Nova Home responsiva, com imagens WebP locais, baseada no conceito visual discutido.
- Menu do torcedor, consulta pública de partidas com preço inicial e ocupação, cadastro em três etapas e login no checkout.
- Portal institucional: planos, solicitação, aprovação/rejeição por administrador, ativação simulada e acesso restrito à partida autorizada no cenário de cadastro.
- Painel original preservado, com novas abas de análises e assinatura, controle de franquia e aplicação de recomendações mediante confirmação.
- Preços dos planos e franquias ilustrativos: Essencial R$ 499/4 análises; Profissional R$ 1.299/30 análises; Enterprise sob consulta (100 análises apenas no cenário demo).

### Executar e testar

Abra `index.html` ou publique os arquivos na raiz do GitHub Pages. Para teste local por servidor: `python -m http.server 8000` e abra `http://localhost:8000`.

1. A Home abre por padrão. Acesse a área do torcedor para consultar jogos sem login. Escolha setor, quantidade, adicione ao carrinho e continue para o pagamento. Crie conta usando **Preencher Demo**, avance pelas três etapas e simule o pagamento. Para entrar posteriormente, use `torcedor@example.invalid` e `123456` na mesma sessão do navegador.
2. Acesso rápido ao gestor: botão **Preencher gestor de exemplo** (e-mail `gestor@example.invalid`, senha `demo2027`). Essa conta de demonstração tem acesso às seis partidas para facilitar a avaliação acadêmica.
3. Para testar a validação institucional: gestor > conhecer planos > solicitar contratação > preencher exemplo fictício > enviar. Na Home, abra **Administração (demo)** no rodapé; código `admin2027`; aprove a solicitação. Volte à área do gestor > consultar solicitação / ativar assinatura > informe `clube@example.invalid` e `demo2027` > simule pagamento > entre no painel. O cadastro fica restrito à partida selecionada, para demonstrar autorização por arena.
4. Na aba **Análises por IA**, selecione Novorizontino × Mirassol na conta de exemplo (ou na solicitação autorizada para essa arena), gere a análise e aprove o ajuste. O valor inicial da arquibancada deve passar de R$ 80 a R$ 56 sob o teto padrão de 30%. Na visão do torcedor, confira a alteração. A aba Minha assinatura mostra a franquia consumida.

### Publicação no GitHub

Faça backup ou crie uma branch antes de alterar. Extraia o ZIP e copie o conteúdo da pasta do projeto para a raiz do repositório existente, substituindo os arquivos correspondentes e adicionando `img/`, `vendor/` e `js/portal.js`. Preserve arquivos próprios que não estejam neste pacote. Faça commit e push, ou envie os arquivos pela interface GitHub. Mantenha GitHub Pages apontando para a mesma branch/pasta utilizada anteriormente.

### Arquivos

- `index.html`: Home, menu torcedor, novos pontos de integração e ajustes no cadastro/login e checkout existentes.
- `css/style.css`: estilos adicionais responsivos.
- `js/portal.js`: novos fluxos de perfil, assinatura, administração e análise simulada.
- `js/gestor.js`: integração das recomendações e verificação demonstrativa de perfil.
- `js/torcedor.js`: preservado.
- `img/`: três imagens ilustrativas recortadas do conceito visual gerado para o projeto.
- `vendor/`: Bootstrap 5.3.6 (MIT), incluído localmente; Bootstrap Icons continua por CDN.

### Limites importantes

Este é um protótipo estático, não um sistema de produção. Não use dados, senhas, cartões ou documentos reais. Dados de teste são armazenados na sessão do navegador; as credenciais demonstrativas estão no código e podem ser inspecionadas. A aprovação e o pagamento são simulados e não constituem controle de acesso seguro. As alterações de preços e vendas da sessão são mantidas em memória; não há sincronização entre usuários ou persistência de servidor. A recomendação usa apenas uma regra de ocupação e respeita o teto configurado; não há IA preditiva treinada, integração com clima/classificação, faturamento real, renovação mensal automatizada, QR válido, biometria ou envio de e-mails. As regras originais de reserva, disponibilidade e relatórios são demonstrações e requerem validação adicional antes de uso real. As opções de múltiplas arenas dos planos são propostas comerciais, não uma implementação completa de gestão multiempresa. A conformidade legal e segurança de produção não foram verificadas.

Para produção: backend, banco de dados, autenticação e autorização por instituição, hash de senhas, auditoria, gateway de pagamento, gestão de franquias no servidor e integração de um modelo preditivo validado. Não publique dados reais no GitHub.

### Verificação realizada

Sintaxe JavaScript conferida com Node. Teste de interface em Chromium com conteúdo local incorporado (a navegação direta foi bloqueada pelo ambiente de teste), armazenamento de sessão simulado e CDN desabilitada: Home, login inválido, solicitação institucional, aprovação, ativação, restrição à partida autorizada, análise e reajuste, atualização do valor ao torcedor, cadastro em três etapas, checkout por cartão fictício e largura mobile de 390 px. Nenhum erro JavaScript foi observado nesse percurso. Ainda é necessário testar o site publicado, os demais caminhos de pagamento, acessibilidade e cenários de exceção.
