# Onda 1: Voltar a publicar e a conferir o catálogo — E015 a E024

Objetivo: Mudanças voltam a entrar no site e a vitrine volta a ser conferida com o cadastro todo dia, com aviso quando parar. Leia antes as [regras globais](../PLANO_200_ETAPAS.md#4-regras-globais-de-execução); as decisões DPnn estão em [DECISOES_PENDENTES.md](../DECISOES_PENDENTES.md).

### E015 — Aceitar a curadoria com menos de oito peças, se o dono aprovar

- **Rastreio:** OBS-FLUXO-04
- **Onda / ordem:** onda 1 · depois de E010 · paralelizável com E017–E019
- **Objetivo de negócio:** uma peça que saiu de linha pode ser retirada sem quebrar a vitrine.
- **Tipo:** script · **Risco:** R1 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** DP04
- **Contexto mínimo:** OBS-FLUXO-04 (FLUXO_PUBLICACAO_EDITORIAL.md): O sincronizador recusa snapshot com número diferente de 8. Se uma peça sair de linha na gestão (uma das causas possíveis da réplica parada), a saída é trocar por outra ou mudar o (…). Evidência: `scripts/sync-site-catalog.mjs:54-58`.
- **Escopo — fazer:**
  1. Se o dono aprovar: PR em scripts/sync-site-catalog.mjs (aceitar 6..8), scripts/check-editorial-live.mjs e texto fixo de src/components/Storefront.tsx:1327, com testes em scripts/tests/catalog-boundary.test.mjs.
  2. PR de docs: docs/FLUXO_PUBLICACAO_EDITORIAL.md:33 e docs/GOVERNANCA_EDITORIAL_E_CURADORIA.md com a nova regra.
  3. Só executar se DP04 aprovar a faixa de 6 a 8 peças; senão registrar a etapa como `⛔ bloqueada — DP04`.
- **Escopo — NÃO fazer:** Não passar de 8 peças (D08) nem publicar peça sem ficha aprovada.
- **Arquivos/objetos esperados:** `scripts/sync-site-catalog.mjs`, `scripts/check-editorial-live.mjs`, `src/components/Storefront.tsx`, `scripts/tests/catalog-boundary.test.mjs`.
- **Checklist de conclusão:**
  - [ ] node --test scripts/tests/catalog-boundary.test.mjs → passa com caso de 7 peças aceito e 9 recusado
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Execução real com saída anexada (comando ou run)
  - [ ] Inventário atualizado: OBS-FLUXO-04 → resolvido (E015)
- **Evidência a anexar:** link da PR e saída da execução real · **Rollback:** reverter a PR; a próxima execução usa a versão anterior · **Se travar:** regra 11.

### E016 — Réplica deixa de apagar a embalagem preenchida no console

- **Rastreio:** OBS-CONSOLE-01
- **Onda / ordem:** onda 1 · depois de E009 · paralelizável com E010, E018, E019
- **Objetivo de negócio:** o que o operador preenche na ficha não some no dia seguinte.
- **Tipo:** script · **Risco:** R2 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** DP14
- **Contexto mínimo:** OBS-CONSOLE-01 (CONSOLE_DE_OPERACAO.md): O console deixa editar material, medidas, peso e embalagem, mas a réplica diária regrava esses quatro campos com o que está no snapshot (embalagem sempre nula) e ainda compara (…). Evidência: `scripts/sync-site-catalog.mjs:150-153`.
- **Escopo — fazer:**
  1. PR: em scripts/sync-site-catalog.mjs, não enviar packaging no PATCH de peça existente; teste novo em scripts/tests/catalog-boundary.test.mjs ('embalagem editada sobrevive à réplica').
- **Escopo — NÃO fazer:** Não escrever a embalagem de volta na gestão; não tirar a conferência de material/medidas/peso com a origem.
- **Arquivos/objetos esperados:** `scripts/sync-site-catalog.mjs`, `scripts/tests/catalog-boundary.test.mjs`.
- **Checklist de conclusão:**
  - [ ] node --test scripts/tests/catalog-boundary.test.mjs → passa, com o teste da embalagem
  - [ ] grep -c 'delete fields.packaging' scripts/sync-site-catalog.mjs → 1
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Execução real com saída anexada (comando ou run)
  - [ ] Inventário: parte de OBS-CONSOLE-01 anotada (E016)
- **Evidência a anexar:** link da PR e saída da execução real · **Rollback:** reverter a PR; a próxima execução usa a versão anterior · **Se travar:** regra 11.

### E017 — Console mostra como só leitura os campos que vêm do cadastro

- **Rastreio:** OBS-CONSOLE-01
- **Onda / ordem:** onda 1 · depois de E016 · paralelizável com E014, E015, E019
- **Objetivo de negócio:** o operador não perde tempo editando o que a réplica vai regravar.
- **Tipo:** código-front · **Risco:** R1 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** DP14
- **Contexto mínimo:** OBS-CONSOLE-01 (CONSOLE_DE_OPERACAO.md): O console deixa editar material, medidas, peso e embalagem, mas a réplica diária regrava esses quatro campos com o que está no snapshot (embalagem sempre nula) e ainda compara (…). Evidência: `scripts/sync-site-catalog.mjs:150-153`.
- **Escopo — fazer:**
  1. No mesmo PR ou em PR seguinte: em src/components/OperationsConsole.tsx e src/lib/operations-console.ts, material, medidas e peso passam a só leitura com a nota 'vem da gestão'; ajustar scripts/tests/console-operations.test.mjs e tests/console.spec.ts.
  2. PR de docs: corrigir docs/CONSOLE_DE_OPERACAO.md:63-65 e :193-194 com o dono de cada campo.
- **Escopo — NÃO fazer:** Não escrever a embalagem de volta na gestão; não tirar a conferência de material/medidas/peso com a origem.
- **Arquivos/objetos esperados:** `src/components/OperationsConsole.tsx`, `src/lib/operations-console.ts`, `scripts/tests/console-operations.test.mjs`, `tests/console.spec.ts`.
- **Checklist de conclusão:**
  - [ ] node --test scripts/tests/catalog-boundary.test.mjs → passa, com o teste da embalagem
  - [ ] grep -c 'delete fields.packaging' scripts/sync-site-catalog.mjs → 1
  - [ ] npx playwright test tests/console.spec.ts → passa
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário atualizado: OBS-CONSOLE-01 → resolvido (E017)
- **Evidência a anexar:** PR, deploy e captura do comportamento no ar · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E018 — Fixar a Action por SHA e listar no exemplo as variáveis do console

- **Rastreio:** P-143, OBS-ENV-01
- **Onda / ordem:** onda 1 · depois de E006 · paralelizável com E009, E015, E016
- **Objetivo de negócio:** a verificação automática deixa de depender de uma versão que terceiros podem trocar.
- **Tipo:** workflow-CI · **Risco:** R3 · **Esforço:** P · **Aprovação humana:** sim
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** P-143 (critério 143 do plano de 23/09): Segredos e cadeia do CI: Actions fixadas por SHA e lista de variáveis fiel ao código. OBS-ENV-01 (README.md): Alinhar .env.example e README às variáveis que o código realmente lê.
- **Escopo — fazer:**
  1. (P-143) PR: fixar `actions/cache` pelo SHA da versão v4 em .github/workflows/quality.yml:52, com a tag em comentário, como nos outros passos.
  2. (OBS-ENV-01) PR só de docs/config de exemplo: em .env.example, acrescentar PROMO_PREMIUM_CONSOLE_ENABLED=false e PROMO_PREMIUM_CONSOLE_TOKEN= (com o comentário das regras: 32+ caracteres, sem espaços) e retirar SUPABASE_JWKS_URL; citar as duas do console no README com link para docs/CONSOLE_DE_OPERACAO.md.
- **Escopo — NÃO fazer:** Não pôr valor de variável em arquivo; não alterar outros passos do workflow.
- **Arquivos/objetos esperados:** `.github/workflows/quality.yml`, `.env.example`.
- **Checklist de conclusão:**
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] rg -c 'uses: [^@ ]+@v[0-9]' .github/workflows → 0 arquivos com ocorrência
  - [ ] rg -c 'PROMO_PREMIUM_CONSOLE_' .env.example → 2
  - [ ] grep -c 'PROMO_PREMIUM_CONSOLE' .env.example → 2
  - [ ] grep -c 'SUPABASE_JWKS_URL' .env.example → 0
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Run na `main` com o teste ou passo novo executado (link)
  - [ ] Inventário atualizado: OBS-ENV-01 → resolvido (E018)
- **Evidência a anexar:** link da PR e do run com o passo novo · **Rollback:** reverter a PR do workflow · **Se travar:** regra 11.

### E019 — Reexecução automática dos testes de navegador com relatório do que precisou repetir

- **Rastreio:** OBS-PRS-30, P-185
- **Onda / ordem:** onda 1 · depois de E006 · paralelizável com E015–E017
- **Objetivo de negócio:** uma falha passageira de navegador deixa de travar a entrada de mudanças, sem esconder teste instável.
- **Tipo:** teste · **Risco:** R3 · **Esforço:** P · **Aprovação humana:** sim
- **Decisão pendente:** DP07
- **Contexto mínimo:** OBS-PRS-30 (conferência de 31/12): A PR #30 troca `retries: 0` por 1 reexecução na CI em playwright.config.ts (1 linha; não conflita com nenhuma outra PR). Evidência: `tests/catalogs.spec.ts:100`. Relacionados: P-185.
- **Escopo — fazer:**
  1. Só leitura: `git fetch origin pull/30/head && git diff origin/main...FETCH_HEAD`.
  2. Abrir PR NOVA a partir da main depois da E006, reaplicando a linha de playwright.config.ts e acrescentando um reporter que liste os testes 'flaky' no resumo do job.
  3. CI verde; merge por squash; fechar a #30 com link.
- **Escopo — NÃO fazer:** Não usar a reexecução para esconder o teste da data (OBS-CI-01); não subir para mais de 1 tentativa.
- **Arquivos/objetos esperados:** `playwright.config.ts`.
- **Checklist de conclusão:**
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] rg -c 'retries: process.env.CI \? 1 : 0' playwright.config.ts → 1
  - [ ] Run de 'Quality gates' verde na main após o merge
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Run na `main` com o teste ou passo novo executado (link)
  - [ ] Inventário atualizado: OBS-PRS-30 → resolvido (E019)
- **Evidência a anexar:** link da PR e do run com o teste executado · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E020 — Registrar o incidente de dezembro (verificação e réplica paradas)

- **Rastreio:** P-42, P-115
- **Onda / ordem:** onda 1 · depois de E007, E011 · paralelizável com E021, E023
- **Objetivo de negócio:** o histórico explica por que nada entrou no ar em dezembro e como foi resolvido.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** P-42 (critério 42 do plano de 23/09): Manter os oito produtos com ID, SKU e nome de origem sincronizados com o cadastro. P-115 (critério 115 do plano de 23/09): Exportação do briefing comprovada por teste automatizado.
- **Escopo — fazer:**
  1. (P-42) PR de documentação: registrar o incidente e a causa em docs/audit e atualizar o critério 042 em src/lib/plan.json; `node scripts/generate-plan.mjs` e `npm run check:plan`.
  2. (P-115) PR de documentação: nota em docs/audit sobre a causa e revalidação dos critérios 114, 115 e 183 em src/lib/plan.json; `node scripts/generate-plan.mjs` e `npm run check:plan`.
- **Escopo — NÃO fazer:** Não alterar plan.json aqui (fica para E191).
- **Arquivos/objetos esperados:** `src/lib/plan.json`, `scripts/generate-plan.mjs`.
- **Checklist de conclusão:**
  - [ ] `ls docs/audit/*-incidente-dezembro.md` → 1 arquivo com causa, datas e ids dos runs
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário atualizado: P-115, P-42 → resolvido (E020)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E021 — Auditoria semanal de dependências e arquivo do Dependabot

- **Rastreio:** P-150
- **Onda / ordem:** onda 1 · depois de E006 · paralelizável com E020, E023
- **Objetivo de negócio:** vulnerabilidade nova em dependência é vista mesmo quando ninguém abre PR.
- **Tipo:** workflow-CI · **Risco:** R3 · **Esforço:** P · **Aprovação humana:** sim
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** P-150 (critério 150 do plano de 23/09): detalhe só no item da fonte; reconfirmar antes de mexer.
- **Escopo — fazer:**
  1. PR: .github/dependabot.yml (npm e github-actions, semanal) e gatilho `schedule` semanal em .github/workflows/quality.yml só para o passo de auditoria de dependências.
- **Escopo — NÃO fazer:** Nada além dos itens do rastreio; não refatorar o que funciona.
- **Arquivos/objetos esperados:** `.github/workflows/quality.yml`, `.github/dependabot.yml` (novo).
- **Checklist de conclusão:**
  - [ ] `ls .github/dependabot.yml` → existe
  - [ ] `rg -c "schedule:" .github/workflows/quality.yml` → ≥1
  - [ ] Aprovação humana registrada (quem/quando) antes do merge
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Run na `main` com o teste ou passo novo executado (link)
  - [ ] Inventário: parte de P-150 anotada (E021)
- **Evidência a anexar:** link da PR e do run com o passo novo · **Rollback:** reverter a PR do workflow · **Se travar:** regra 11.

### E022 — Conferir e ligar os alertas e as atualizações de segurança do Dependabot

- **Rastreio:** P-150
- **Onda / ordem:** onda 1 · depois de E021 · paralelizável com nenhuma
- **Objetivo de negócio:** o repositório passa a propor sozinho a correção de dependência vulnerável.
- **Tipo:** config-painel · **Risco:** R3 · **Esforço:** P · **Aprovação humana:** sim
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** P-150 (critério 150 do plano de 23/09): detalhe só no item da fonte; reconfirmar antes de mexer.
- **Escopo — fazer:**
  1. Configuração (dono ou agente com permissão de administração do repositório): ligar alertas e atualizações de segurança do Dependabot.
- **Escopo — NÃO fazer:** Nada além dos itens do rastreio; não refatorar o que funciona.
- **Arquivos/objetos esperados:** painel do serviço (sem arquivo de código).
- **Checklist de conclusão:**
  - [ ] Estado anterior registrado (consulta ou leitura do painel, com data)
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] Configuração de segurança do repositório mostra `dependabot_security_updates` = enabled (leitura pela API registrada em EXECUCAO.md)
  - [ ] Ajuste lido depois de aplicado, com data (segredo: só o nome)
  - [ ] Inventário: parte de P-150 anotada (E022)
- **Evidência a anexar:** aprovação do dono e leitura antes e depois, sem valor de segredo · **Rollback:** voltar ao valor anterior registrado antes do ajuste · **Se travar:** regra 11.

### E023 — Corrigir o aviso de réplica atrasada que fala em preço

- **Rastreio:** OBS-CONSOLE-09
- **Onda / ordem:** onda 1 · depois de E006 · paralelizável com E020, E021
- **Objetivo de negócio:** o console deixa de citar um dado que a vitrine não publica.
- **Tipo:** código-front · **Risco:** R1 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-CONSOLE-09 (CONSOLE_DE_OPERACAO.md): O texto do console e do documento alerta para 'nome ou preço antigo'. A vitrine não publica preço (D03) e a réplica não traz preço. Evidência: `src/components/OperationsConsole.tsx:475`.
- **Escopo — fazer:**
  1. PR: trocar as duas frases em src/components/OperationsConsole.tsx e a linha 53 de docs/CONSOLE_DE_OPERACAO.md; ajustar o texto esperado em scripts/tests/console-operations.test.mjs e tests/console.spec.ts, se citarem a frase.
- **Escopo — NÃO fazer:** Nada além dos itens do rastreio; não refatorar o que funciona.
- **Arquivos/objetos esperados:** `src/components/OperationsConsole.tsx`, `scripts/tests/console-operations.test.mjs`, `tests/console.spec.ts`.
- **Checklist de conclusão:**
  - [ ] grep -rc 'preço antigo' src docs/CONSOLE_DE_OPERACAO.md / grep -v ':0' / wc -l → 0
  - [ ] npm run test:console-operations → passa
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário atualizado: OBS-CONSOLE-09 → resolvido (E023)
- **Evidência a anexar:** PR, deploy e captura do comportamento no ar · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E024 — Verificação da onda 1: publicar e conferir voltaram a funcionar

- **Rastreio:** P-183, OBS-REPLICA-01, OBS-DEPLOY-01, OBS-REPLICA-02
- **Onda / ordem:** onda 1 · depois de E007, E011, E013 · paralelizável com nenhuma
- **Objetivo de negócio:** o dono tem a prova de que mudanças entram no ar e de que o catálogo é conferido todo dia.
- **Tipo:** verificação · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** os IDs e as evidências estão nas etapas desta onda.
- **Escopo — fazer:**
  1. Conferir no ambiente publicado e nos registros: último run de "Quality gates" na main, dois runs agendados seguidos da réplica, deployment de produção do último commit e a issue de aviso da E013.
- **Escopo — NÃO fazer:** Não corrigir o que reprovar: reabrir a etapa de origem.
- **Arquivos/objetos esperados:** `docs/plano-execucao-2026-12-25/EXECUCAO.md`.
- **Checklist de conclusão:**
  - [ ] Último run de "Quality gates" na main = success
  - [ ] Dois runs agendados seguidos de "Catalog source guard" = success
  - [ ] Deployment de produção do último commit da main = concluído
  - [ ] Resultado registrado em `EXECUCAO.md` + decisão de fluxo (seguir / reabrir a etapa de origem)
- **Evidência a anexar:** saída das leituras, com data · **Rollback:** não se aplica (só leitura) · **Se travar:** regra 11.
