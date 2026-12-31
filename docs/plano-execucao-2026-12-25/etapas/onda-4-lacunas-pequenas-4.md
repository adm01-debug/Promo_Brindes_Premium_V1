# Onda 4: Lacunas pequenas de produto, console e testes — E095 a E104

Objetivo: Ajustes de filtro, ficha, console e testes que não dependem de decisão grande. Leia antes as [regras globais](../PLANO_200_ETAPAS.md#4-regras-globais-de-execução); as decisões DPnn estão em [DECISOES_PENDENTES.md](../DECISOES_PENDENTES.md).

### E095 — Dividir a tela principal: extrair o diálogo do briefing

- **Rastreio:** OBS-ARQ-01
- **Onda / ordem:** onda 4 · depois de E046 · paralelizável com nenhuma
- **Objetivo de negócio:** mudanças na vitrine deixam de conflitar todas no mesmo arquivo.
- **Tipo:** código-front · **Risco:** R1 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-ARQ-01 (ARQUITETURA_E_INTEGRACAO.md): A divisão planejada não começou: src/components/Storefront.tsx tem 2.402 linhas num único componente de cliente. 9 das 17 PRs abertas alteram esse arquivo. Evidência: `src/components/Storefront.tsx`.
- **Escopo — fazer:**
  1. Medição: `npm run check:performance-budget` e anotar o JavaScript gzip da rota / como linha de base.
  2. PR 1: extrair o diálogo de briefing para componente próprio, sem mudança de comportamento.
- **Escopo — NÃO fazer:** Sem mudar texto, visual ou comportamento; não começar com PRs abertas sobre o mesmo arquivo; nada de provider do backoffice.
- **Arquivos/objetos esperados:** ⚠️ confirmar na execução (prováveis: `src/components/Storefront.tsx`).
- **Checklist de conclusão:**
  - [ ] npm run check:performance-budget → passa com a rota / igual ou menor que a linha de base
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário: parte de OBS-ARQ-01 anotada (E095)
- **Evidência a anexar:** PR, deploy e captura do comportamento no ar · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E096 — Dividir a tela principal: extrair seleção e favoritos

- **Rastreio:** OBS-ARQ-01
- **Onda / ordem:** onda 4 · depois de E095 · paralelizável com nenhuma
- **Objetivo de negócio:** a seleção pode evoluir sem risco para a busca.
- **Tipo:** código-front · **Risco:** R1 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-ARQ-01 (ARQUITETURA_E_INTEGRACAO.md): A divisão planejada não começou: src/components/Storefront.tsx tem 2.402 linhas num único componente de cliente. 9 das 17 PRs abertas alteram esse arquivo. Evidência: `src/components/Storefront.tsx`.
- **Escopo — fazer:**
  1. PR 2: extrair seleção e favoritos.
- **Escopo — NÃO fazer:** Sem mudar texto, visual ou comportamento; não começar com PRs abertas sobre o mesmo arquivo; nada de provider do backoffice.
- **Arquivos/objetos esperados:** ⚠️ confirmar na execução (prováveis: `src/components/Storefront.tsx`).
- **Checklist de conclusão:**
  - [ ] `git diff --stat` da PR mostra só os arquivos desta etapa
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário: parte de OBS-ARQ-01 anotada (E096)
- **Evidência a anexar:** PR, deploy e captura do comportamento no ar · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E097 — Dividir a tela principal: extrair busca e filtros

- **Rastreio:** OBS-ARQ-01
- **Onda / ordem:** onda 4 · depois de E096 · paralelizável com nenhuma
- **Objetivo de negócio:** a busca pode evoluir sem risco para o briefing, sem aumentar o peso da home.
- **Tipo:** código-front · **Risco:** R1 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-ARQ-01 (ARQUITETURA_E_INTEGRACAO.md): A divisão planejada não começou: src/components/Storefront.tsx tem 2.402 linhas num único componente de cliente. 9 das 17 PRs abertas alteram esse arquivo. Evidência: `src/components/Storefront.tsx`.
- **Escopo — fazer:**
  1. PR 3: extrair busca e filtros; conferir que o bundle da home não cresceu.
- **Escopo — NÃO fazer:** Sem mudar texto, visual ou comportamento; não começar com PRs abertas sobre o mesmo arquivo; nada de provider do backoffice.
- **Arquivos/objetos esperados:** ⚠️ confirmar na execução (prováveis: `src/components/Storefront.tsx`).
- **Checklist de conclusão:**
  - [ ] wc -l src/components/Storefront.tsx → menos de 1200
  - [ ] npm run check:performance-budget → passa com a rota / igual ou menor que a linha de base
  - [ ] npm run test:e2e → 243 execuções passam
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário atualizado: OBS-ARQ-01 → resolvido (E097)
- **Evidência a anexar:** PR, deploy e captura do comportamento no ar · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E098 — Projeto de celular nos testes de navegador

- **Rastreio:** P-57
- **Onda / ordem:** onda 4 · depois de E006 · paralelizável com E091–E093
- **Objetivo de negócio:** seleção e briefing passam a ser testados em perfil de celular a cada mudança.
- **Tipo:** teste · **Risco:** R1 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** P-57 (critério 57 do plano de 23/09): Só há automação em navegador de mesa com viewport reduzido (playwright.config.ts usa Desktop Chrome/Firefox/Safari). Evidência: `tests/storefront.spec.ts:159`.
- **Escopo — fazer:**
  1. PR de teste: acrescentar em playwright.config.ts um projeto móvel (devices['Pixel 7']) restrito a tests/storefront.spec.ts com --grep de seleção e briefing, medindo o tempo extra do CI.
- **Escopo — NÃO fazer:** Emulação não substitui o aparelho: não marcar done só com o projeto móvel do Playwright.
- **Arquivos/objetos esperados:** `playwright.config.ts`, `tests/storefront.spec.ts`.
- **Checklist de conclusão:**
  - [ ] `rg -c 'Pixel 7' playwright.config.ts` → 1
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Run na `main` com o teste ou passo novo executado (link)
  - [ ] Inventário: parte de P-57 anotada (E098)
- **Evidência a anexar:** link da PR e do run com o teste executado · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E099 — Tabela de transições da jornada a partir do código

- **Rastreio:** P-60
- **Onda / ordem:** onda 4 · depois de E001 · paralelizável com E091, E093, E094
- **Objetivo de negócio:** cada passo do pedido tem entrada, saída, erro e responsável por papel escritos.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** P-60 (critério 60 do plano de 23/09): Fluxos descritos em prosa; falta a tabela de transições (entrada, saída, erro, responsável por papel) cobrindo navegação → seleção → briefing → POST /api/briefings → console, e o (…). Evidência: `docs/ARQUITETURA_INFORMACAO_E_FLUXOS.md:23-43`.
- **Escopo — fazer:**
  1. PR de documentação: criar docs/WIREFLOWS.md com uma linha por transição a partir do código (rotas de src/app e códigos de resposta de src/app/api/briefings/route.ts) e o papel de docs/DECISOES 'Donos por papel'.
- **Escopo — NÃO fazer:** Não descrever fluxo que o código não tem (CRM, confirmação por e-mail).
- **Arquivos/objetos esperados:** `src/app/api/briefings/route.ts`, `docs/WIREFLOWS.md` (novo).
- **Checklist de conclusão:**
  - [ ] `rg -c '^\/ ' docs/WIREFLOWS.md` → 10 ou mais
  - [ ] `rg -c '503/409/429' docs/WIREFLOWS.md` → 3 ou mais
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário: parte de P-60 anotada (E099)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E100 — Registro versionado de cada mudança de publicação

- **Rastreio:** OBS-FLUXO-02
- **Onda / ordem:** onda 4 · depois de E051 · paralelizável com E101–E103
- **Objetivo de negócio:** fica registrado quem publicou ou retirou cada peça e por quê.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** DP24
- **Contexto mínimo:** OBS-FLUXO-02 (FLUXO_PUBLICACAO_EDITORIAL.md): O guia exige um registro por alteração, mas não diz onde, e nenhuma das duas ferramentas (comando e console) grava quem mudou o quê. Não há arquivo de registro no repositório. Evidência: `src/lib/operations-console.ts`.
- **Escopo — fazer:**
  1. PR só de docs: criar docs/editorial/registro-publicacao.md com os campos da linha 96 e apontá-lo no guia e no console.
- **Escopo — NÃO fazer:** Não registrar chave, token nem contato de cliente.
- **Arquivos/objetos esperados:** `docs/editorial/registro-publicacao.md` (novo).
- **Checklist de conclusão:**
  - [ ] test -f docs/editorial/registro-publicacao.md → verdadeiro
  - [ ] grep -c 'registro-publicacao' docs/FLUXO_PUBLICACAO_EDITORIAL.md → 1
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário atualizado: OBS-FLUXO-02 → resolvido (E100)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E101 — Roteiro de publicação e de volta com alvos atuais

- **Rastreio:** OBS-RELEASE-03, P-192
- **Onda / ordem:** onda 4 · depois de E007 · paralelizável com E100, E103
- **Objetivo de negócio:** quem precisar voltar uma versão encontra o procedimento válido para hoje.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-RELEASE-03 (2026-09-22-release-operations.md): Roteiros de publicação e de volta com responsável, alvos atuais e conferência automática após publicar. P-192 (critério 192 do plano de 23/09): Publicação reversível: ensaiar a volta para a versão anterior, com responsável.
- **Escopo — fazer:**
  1. (OBS-RELEASE-03) PR só de docs: docs/RUNBOOK_PUBLICACAO_E_ROLLBACK.md com alvo por regra (o deployment de produção pronto imediatamente anterior), responsável por papel e nota sobre as 16 migrations; a auditoria de 22/09 passa a apontar para ele.
  2. (P-192) PR só de docs: roteiro atualizado (alvos atuais, compatibilidade do alvo com as 16 migrations, quem executa) — ver OBS-RELEASE-03.
- **Escopo — NÃO fazer:** A conferência só lê; não promove, não reverte e não toca variável.
- **Arquivos/objetos esperados:** `docs/RUNBOOK_PUBLICACAO_E_ROLLBACK.md` (novo).
- **Checklist de conclusão:**
  - [ ] rg -c '629594c/41f2af9' docs/RUNBOOK_PUBLICACAO_E_ROLLBACK.md → 0
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário: parte de OBS-RELEASE-03, P-192 anotada (E101)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E102 — Conferência automática depois de cada publicação

- **Rastreio:** OBS-RELEASE-03
- **Onda / ordem:** onda 4 · depois de E008, E101 · paralelizável com E100, E103
- **Objetivo de negócio:** uma publicação quebrada é percebida em minutos, sem depender de alguém abrir o site.
- **Tipo:** workflow-CI · **Risco:** R3 · **Esforço:** M · **Aprovação humana:** sim
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-RELEASE-03 (2026-09-22-release-operations.md): Os roteiros não têm responsável; o de volta cita deploys de setembro como alvo; a conferência do passo 5 (home, catálogo, briefing desativado, robots, sitemap, CSP) é manual e não (…). Evidência: `docs/audit/2026-09-22-release-operations.md:38`.
- **Escopo — fazer:**
  1. PR: workflow em .github/workflows/ no evento deployment_status que confere /, /api/catalog?pageSize=1 (200 e x-catalog-source: site-database), /api/briefings (configured:false) e /robots.txt, e reprova o commit se falhar.
  2. Conferir no primeiro deploy depois do merge.
- **Escopo — NÃO fazer:** A conferência só lê; não promove, não reverte e não toca variável.
- **Arquivos/objetos esperados:** `.github/workflows/<arquivo>` (novo).
- **Checklist de conclusão:**
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] ls .github/workflows / wc -l → 4
  - [ ] run do workflow novo com conclusão success no deploy seguinte
  - [ ] rg -c '629594c/41f2af9' docs/RUNBOOK_PUBLICACAO_E_ROLLBACK.md → 0
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Run na `main` com o teste ou passo novo executado (link)
  - [ ] Inventário atualizado: OBS-RELEASE-03 → resolvido (E102)
- **Evidência a anexar:** link da PR e do run com o passo novo · **Rollback:** reverter a PR do workflow · **Se travar:** regra 11.

### E103 — Testes de navegador aceitam endereço externo

- **Rastreio:** P-130
- **Onda / ordem:** onda 4 · depois de E006 · paralelizável com E100–E102
- **Objetivo de negócio:** o mesmo teste do contrato pode rodar contra a homologação.
- **Tipo:** teste · **Risco:** R1 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** P-130 (critério 130 do plano de 23/09): O contrato só é exercitado contra o build local do CI (e o CI está vermelho desde 03/12, ver P-183). Não há homologação onde repetir; variantes e preço seguem fora por D02/D03. Evidência: `tests/public-api.spec.ts`.
- **Escopo — fazer:**
  1. PR: playwright.config.ts aceita `PLAYWRIGHT_BASE_URL`; quando definida, não sobe webServer local.
- **Escopo — NÃO fazer:** Não apontar a suíte para produção nem para a origem; não incluir preço ou variantes no DTO.
- **Arquivos/objetos esperados:** `playwright.config.ts`.
- **Checklist de conclusão:**
  - [ ] `rg -c "PLAYWRIGHT_BASE_URL" playwright.config.ts` → ≥1
  - [ ] `npm run test:e2e -- tests/public-api.spec.ts` → passa sem a variável definida
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Run na `main` com o teste ou passo novo executado (link)
  - [ ] Inventário: parte de P-130 anotada (E103)
- **Evidência a anexar:** link da PR e do run com o teste executado · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E104 — Verificação da onda 4: lacunas pequenas fechadas no ar

- **Rastreio:** SF-03, OBS-SFAUD-02, P-154
- **Onda / ordem:** onda 4 · depois de E074, E078, E097 · paralelizável com nenhuma
- **Objetivo de negócio:** o dono confere na prévia os ajustes de filtro, ficha e console.
- **Tipo:** verificação · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** os IDs e as evidências estão nas etapas desta onda.
- **Escopo — fazer:**
  1. Conferir no ambiente publicado, por request: `/?ocasiao=nao-existe` mostra o aviso; a home não contém `localhost`; a ficha de um kit mostra itens inclusos ou "A confirmar".
- **Escopo — NÃO fazer:** Não corrigir o que reprovar: reabrir a etapa de origem.
- **Arquivos/objetos esperados:** `docs/plano-execucao-2026-12-25/EXECUCAO.md`.
- **Checklist de conclusão:**
  - [ ] `curl -s https://<alias>/ / grep -c localhost` → 0
  - [ ] Último run de "Quality gates" na main = success
  - [ ] Resultado registrado em `EXECUCAO.md` + decisão de fluxo (seguir / reabrir a etapa de origem)
- **Evidência a anexar:** saída das leituras, com data · **Rollback:** não se aplica (só leitura) · **Se travar:** regra 11.
