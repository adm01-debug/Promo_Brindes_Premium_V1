# Fechamento — E191 a E200

Objetivo: Documentos reconciliados, inventário fechado e relatório ao dono. Leia antes as [regras globais](../PLANO_200_ETAPAS.md#4-regras-globais-de-execução); as decisões DPnn estão em [DECISOES_PENDENTES.md](../DECISOES_PENDENTES.md).

Dependências (a seta aponta para a etapa que espera):

```mermaid
graph LR
  E070 --> E191
  E142 --> E192
  E191 --> E192
  E190 --> E193
  E192 --> E193
  E104 --> E194
  E163 --> E194
  E046 --> E195
  E187 --> E195
  E193 --> E196
  E196 --> E197
  E197 --> E198
  E198 --> E199
  E199 --> E200
```

### E191 — Atualizar no plano antigo os critérios tocados nas ondas 1 a 3

- **Rastreio:** OBS-REV-02, P-189, P-42, P-115, P-183, P-143
- **Onda / ordem:** onda 8 · depois de E070 · paralelizável com nenhuma
- **Objetivo de negócio:** o plano de 200 critérios do site registra o que foi resolvido.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-REV-02 (REVISAO_EXAUSTIVA_PLANO.md): plan.json e a revisão seguem no commit e4c1031. Estão desatualizados: linha 'Produto' ('uma foto, descrição, SKU e mínimo'. Evidência: `src/lib/plan.json`. Relacionados: P-189, P-42, P-115, P-183, P-143.
- **Escopo — fazer:**
  1. Na matriz de rastreabilidade, listar os critérios P-<n> que as etapas das ondas 1 a 3 marcaram como resolvidos; para cada um, atualizar em src/lib/plan.json status, audit.finding, audit.nextAction e audit.evidence com o link da PR que o resolveu; rodar `node scripts/generate-plan.mjs` (regenera docs/PLANO_200_ETAPAS.md e .csv).
- **Escopo — NÃO fazer:** Não mudar os 200 objetivos; critério só vira done com evidência no repositório.
- **Arquivos/objetos esperados:** `src/lib/plan.json`, `scripts/generate-plan.mjs`, `docs/PLANO_200_ETAPAS.md`.
- **Checklist de conclusão:**
  - [ ] `npm run check:plan` → passa
  - [ ] `git diff --stat` mostra só src/lib/plan.json, docs/PLANO_200_ETAPAS.md e docs/PLANO_200_ETAPAS.csv
  - [ ] Todo critério alterado cita em audit.evidence a PR que o resolveu
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário: parte de OBS-REV-02, P-189, P-42, P-115 anotada (E191)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E192 — Atualizar no plano antigo os critérios tocados nas ondas 4 e 5

- **Rastreio:** OBS-REV-02, P-189, P-133, P-139, P-154, P-155
- **Onda / ordem:** onda 8 · depois de E142, E191 · paralelizável com nenhuma
- **Objetivo de negócio:** o plano de 200 critérios acompanha o que entrou no caminho do pedido.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-REV-02 (REVISAO_EXAUSTIVA_PLANO.md): plan.json e a revisão seguem no commit e4c1031. Estão desatualizados: linha 'Produto' ('uma foto, descrição, SKU e mínimo'. Evidência: `src/lib/plan.json`. Relacionados: P-189, P-133, P-139, P-154, P-155.
- **Escopo — fazer:**
  1. Na matriz de rastreabilidade, listar os critérios P-<n> que as etapas das ondas 4 e 5 marcaram como resolvidos; para cada um, atualizar em src/lib/plan.json status, audit.finding, audit.nextAction e audit.evidence com o link da PR que o resolveu; rodar `node scripts/generate-plan.mjs` (regenera docs/PLANO_200_ETAPAS.md e .csv).
- **Escopo — NÃO fazer:** Não mudar os 200 objetivos; critério só vira done com evidência no repositório.
- **Arquivos/objetos esperados:** `src/lib/plan.json`, `scripts/generate-plan.mjs`, `docs/PLANO_200_ETAPAS.md`.
- **Checklist de conclusão:**
  - [ ] `npm run check:plan` → passa
  - [ ] `git diff --stat` mostra só src/lib/plan.json, docs/PLANO_200_ETAPAS.md e docs/PLANO_200_ETAPAS.csv
  - [ ] Todo critério alterado cita em audit.evidence a PR que o resolveu
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário: parte de OBS-REV-02, P-189, P-133, P-139 anotada (E192)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E193 — Atualizar no plano antigo os critérios tocados nas ondas 6 e 7

- **Rastreio:** OBS-REV-02, P-189, P-8, P-23, P-49, P-191
- **Onda / ordem:** onda 8 · depois de E190, E192 · paralelizável com nenhuma
- **Objetivo de negócio:** o plano de 200 critérios registra as evidências trazidas pelas pessoas.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-REV-02 (REVISAO_EXAUSTIVA_PLANO.md): plan.json e a revisão seguem no commit e4c1031. Estão desatualizados: linha 'Produto' ('uma foto, descrição, SKU e mínimo'. Evidência: `src/lib/plan.json`. Relacionados: P-189, P-8, P-23, P-49, P-191.
- **Escopo — fazer:**
  1. Na matriz de rastreabilidade, listar os critérios P-<n> que as etapas das ondas 6 e 7 marcaram como resolvidos; para cada um, atualizar em src/lib/plan.json status, audit.finding, audit.nextAction e audit.evidence com o link da PR que o resolveu; rodar `node scripts/generate-plan.mjs` (regenera docs/PLANO_200_ETAPAS.md e .csv).
- **Escopo — NÃO fazer:** Não mudar os 200 objetivos; critério só vira done com evidência no repositório.
- **Arquivos/objetos esperados:** `src/lib/plan.json`, `scripts/generate-plan.mjs`, `docs/PLANO_200_ETAPAS.md`.
- **Checklist de conclusão:**
  - [ ] `npm run check:plan` → passa
  - [ ] `git diff --stat` mostra só src/lib/plan.json, docs/PLANO_200_ETAPAS.md e docs/PLANO_200_ETAPAS.csv
  - [ ] Todo critério alterado cita em audit.evidence a PR que o resolveu
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário: parte de OBS-REV-02, P-189, P-8, P-23 anotada (E193)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E194 — Atualizar o backlog do Super Filtro com as evidências

- **Rastreio:** SF-03, SF-08, SF-15, SF-26, SF-27, SF-28, SF-29
- **Onda / ordem:** onda 8 · depois de E104, E163 · paralelizável com nenhuma
- **Objetivo de negócio:** o backlog dos filtros mostra o que foi provado e o que segue dependente de decisão.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** SF-03 (backlog do Super Filtro): Ocasiões das coleções integradas à busca; coleção inválida não abre o catálogo inteiro. SF-08 (backlog do Super Filtro): Limpar por opção, por dimensão e todos, com ordenação preservada e uma confirmação discreta. SF-15 (backlog do Super Filtro): Busca normalizada e aliases controlados (SKU exato, acentos, múltiplas palavras, aliases). Relacionados: SF-26, SF-27, SF-28, SF-29.
- **Escopo — fazer:**
  1. (SF-03) Atualizar docs/BACKLOG_SUPER_FILTRO.csv (SF-03) com a evidência do teste.
  2. (SF-08) Atualizar docs/BACKLOG_SUPER_FILTRO.csv (SF-08).
  3. (SF-15) Atualizar docs/BACKLOG_SUPER_FILTRO.csv (SF-15) citando o teste.
  4. (SF-26) Cada falha vira issue ou PR próprio; atualizar SF-26 no CSV com o link do registro.
- **Escopo — NÃO fazer:** Não mudar a API (já responde 400) nem aceitar slug livre.
- **Arquivos/objetos esperados:** `docs/BACKLOG_SUPER_FILTRO.csv`.
- **Checklist de conclusão:**
  - [ ] `rg -c "Implementado" docs/BACKLOG_SUPER_FILTRO.csv` → número registrado e maior que o de hoje (20)
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário: parte de SF-03, SF-08, SF-15, SF-26 anotada (E194)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E195 — Conferência final do backlog de aproveitamento com o verificador

- **Rastreio:** APV1-29, OBS-DOC-03
- **Onda / ordem:** onda 8 · depois de E046, E187 · paralelizável com nenhuma
- **Objetivo de negócio:** o backlog de aproveitamento termina coerente com o código.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** APV1-29 (backlog de aproveitamento, 28/11): A main confere o plano e os gates (check:plan, check:governance, check:editorial) mas nada confere o backlog APV1: por isso 2 linhas do CSV estão vencidas hoje (OBS-DOC-03). Evidência: `.github/workflows/quality.yml:33-43`. Relacionados: OBS-DOC-03.
- **Escopo — fazer:**
  1. Rodar o verificador da E040 e corrigir as linhas que ele apontar, com a evidência (código e teste) de cada item fechado neste plano.
- **Escopo — NÃO fazer:** Não marcar como implementado item que depende de decisão.
- **Arquivos/objetos esperados:** ⚠️ confirmar na execução (prováveis: `package.json`, `.github/workflows/quality.yml`).
- **Checklist de conclusão:**
  - [ ] Verificador do backlog → passa
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário: parte de APV1-29, OBS-DOC-03 anotada (E195)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E196 — Conferência final dos documentos que a fonte apontou como falsos

- **Rastreio:** OBS-README-02, OBS-VALID-01, OBS-DB-01, P-189
- **Onda / ordem:** onda 8 · depois de E193 · paralelizável com nenhuma
- **Objetivo de negócio:** README, validação e revisão do plano terminam dizendo a mesma coisa que o sistema.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-README-02 (README.md): Linha 24: 'sincronizados no banco dedicado da vitrine em 22/09/2026' → hoje a vitrine é replicada diariamente (último sucesso em 11/12, pela conferência de 31/12) e ganhou ficha (…). Evidência: `src/app/operacoes/page.tsx`. Relacionados: OBS-VALID-01, OBS-DB-01, P-189.
- **Escopo — fazer:**
  1. Reler README.md, docs/VALIDACAO.md, docs/SUPABASE_SITE_DATABASE.md e docs/REVISAO_EXAUSTIVA_PLANO.md contra a main do dia e corrigir o que as ondas 4 a 7 mudaram.
- **Escopo — NÃO fazer:** Não mudar os números do plano aqui; isso é do pacote do plano.
- **Arquivos/objetos esperados:** `README.md`, `docs/VALIDACAO.md`, `docs/SUPABASE_SITE_DATABASE.md`, `docs/REVISAO_EXAUSTIVA_PLANO.md`.
- **Checklist de conclusão:**
  - [ ] `npm run check:plan` e `npm run check:governance` → passam
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário: parte de OBS-README-02, OBS-VALID-01, OBS-DB-01, P-189 anotada (E196)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E197 — Reconciliar o inventário: todo item com destino

- **Rastreio:** P-189, OBS-REV-02
- **Onda / ordem:** onda 8 · depois de E196 · paralelizável com nenhuma
- **Objetivo de negócio:** nenhum item da fonte fica sem resposta.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** P-189 (critério 189 do plano de 23/09): (a) Os 13 gates continuam blocked. (b) O próprio plano está defasado: a revisão é de 23/09 sobre o commit e4c1031 e a main recebeu 19 commits depois. Evidência: `src/lib/plan.json`. Relacionados: OBS-REV-02.
- **Escopo — fazer:**
  1. Em docs/plano-execucao-2026-12-25/, preencher para cada ID da matriz de rastreabilidade: resolvido (etapa e PR), bloqueado (decisão DP ou acesso) ou descartado (motivo).
- **Escopo — NÃO fazer:** Não marcar critério como concluído sem evidência nova; não mexer em gates neste PR.
- **Arquivos/objetos esperados:** ⚠️ confirmar na execução (prováveis: `src/lib/plan.json`, `docs/OBSERVABILIDADE_E_ALERTAS.md`, `docs/governance/release-governance.json`).
- **Checklist de conclusão:**
  - [ ] Matriz sem linha em branco na coluna de destino (contagem registrada)
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário: parte de P-189, OBS-REV-02 anotada (E197)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E198 — Relatório final de cobertura

- **Rastreio:** P-189, P-200
- **Onda / ordem:** onda 8 · depois de E197 · paralelizável com nenhuma
- **Objetivo de negócio:** o dono recebe em uma página o que foi feito, o que depende dele e o que foi descartado.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** P-189 (critério 189 do plano de 23/09): (a) Os 13 gates continuam blocked. (b) O próprio plano está defasado: a revisão é de 23/09 sobre o commit e4c1031 e a main recebeu 19 commits depois. Evidência: `src/lib/plan.json`. Relacionados: P-200.
- **Escopo — fazer:**
  1. Escrever docs/plano-execucao-2026-12-25/RELATORIO_FINAL.md: itens resolvidos, bloqueados e descartados; etapas concluídas, bloqueadas e revertidas; decisões respondidas e pendentes; requisitos de lançamento por estado.
- **Escopo — NÃO fazer:** Não marcar critério como concluído sem evidência nova; não mexer em gates neste PR.
- **Arquivos/objetos esperados:** `docs/plano-execucao-2026-12-25/RELATORIO_FINAL.md` (novo).
- **Checklist de conclusão:**
  - [ ] `ls docs/plano-execucao-2026-12-25/RELATORIO_FINAL.md` → existe com os quatro blocos
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário atualizado: P-200 → resolvido (E198)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E199 — Mini-auditoria só dos itens tocados

- **Rastreio:** P-189, OBS-REV-02
- **Onda / ordem:** onda 8 · depois de E198 · paralelizável com nenhuma
- **Objetivo de negócio:** fica conferido, por outro agente, que o que foi marcado como resolvido está de fato no ar.
- **Tipo:** verificação · **Risco:** R0 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** P-189 (critério 189 do plano de 23/09): (a) Os 13 gates continuam blocked. (b) O próprio plano está defasado: a revisão é de 23/09 sobre o commit e4c1031 e a main recebeu 19 commits depois. Evidência: `src/lib/plan.json`. Relacionados: OBS-REV-02.
- **Escopo — fazer:**
  1. Outro agente (não o que executou) reabre uma amostra de pelo menos uma etapa por onda e todas as R3, e repete o checklist no código e no ambiente publicado.
- **Escopo — NÃO fazer:** Não corrigir nada nesta etapa; só ler e registrar.
- **Arquivos/objetos esperados:** `docs/plano-execucao-2026-12-25/EXECUCAO.md`.
- **Checklist de conclusão:**
  - [ ] Tabela da mini-auditoria (etapa, check repetido, resultado) anexada ao RELATORIO_FINAL.md
  - [ ] Resultado registrado em `EXECUCAO.md` + decisão de fluxo (seguir / reabrir a etapa de origem)
  - [ ] Inventário: parte de P-189, OBS-REV-02 anotada (E199)
- **Evidência a anexar:** saída das leituras, com data · **Rollback:** não se aplica (só leitura) · **Se travar:** regra 11.

### E200 — Reapresentar ao dono as decisões pendentes e fechar o ciclo

- **Rastreio:** P-200, P-199, OBS-DECIS-01
- **Onda / ordem:** onda 8 · depois de E199 · paralelizável com nenhuma
- **Objetivo de negócio:** o dono fecha o ciclo sabendo exatamente o que ainda espera a resposta dele.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** P-200 (critério 200 do plano de 23/09): Não há resultado comercial para encerrar; depende de P-197, P-198 e do ciclo de revisão (P-199). Evidência: `src/lib/plan.json`. Relacionados: P-199, OBS-DECIS-01.
- **Escopo — fazer:**
  1. Atualizar DECISOES_PENDENTES.md com a resposta de cada DP (ou "sem resposta") e levar as que sobraram para a pauta da próxima revisão trimestral (docs/revisoes/).
- **Escopo — NÃO fazer:** Não encerrar ciclo sem resultado medido.
- **Arquivos/objetos esperados:** ⚠️ confirmar na execução (prováveis: `src/lib/plan.json`).
- **Checklist de conclusão:**
  - [ ] Toda DP tem resposta registrada ou a marca "sem resposta" com data
  - [ ] Próxima revisão trimestral tem arquivo de pauta criado
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário: parte de P-200, P-199, OBS-DECIS-01 anotada (E200)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.
