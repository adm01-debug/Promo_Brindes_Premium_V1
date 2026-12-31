# Preparação — E001 a E005

Objetivo: Confirmar o retrato de hoje, os acessos e as causas das duas paradas. Leia antes as [regras globais](../PLANO_200_ETAPAS.md#4-regras-globais-de-execução); as decisões DPnn estão em [DECISOES_PENDENTES.md](../DECISOES_PENDENTES.md).

Dependências (a seta aponta para a etapa que espera):

```mermaid
graph LR
  E001 --> E002 & E003
  E002 --> E004 & E005
  E001
```

### E001 — Revalidar a main e as PRs abertas contra este plano

- **Rastreio:** P-189, OBS-PRS-01
- **Onda / ordem:** onda 0 · depois de nenhuma · paralelizável com nenhuma
- **Objetivo de negócio:** nenhum executor trabalha sobre um retrato vencido do sistema.
- **Tipo:** verificação · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** P-189 (critério 189 do plano de 23/09): (a) Os 13 gates continuam blocked. (b) O próprio plano está defasado: a revisão é de 23/09 sobre o commit e4c1031 e a main recebeu 19 commits depois. Evidência: `src/lib/plan.json`. Relacionados: OBS-PRS-01.
- **Escopo — fazer:**
  1. Comparar o HEAD da main com 330c7aa (`git log 330c7aa..origin/main --stat`); para cada arquivo alterado que este plano cita, marcar a etapa correspondente como `🔄 revalidar` na coluna status do CSV.
  2. Listar as PRs abertas e os arquivos de cada uma; conferir se continuam abertas as PRs #20 a #32 e #34 a #37 e se alguma nova toca docs/plano-execucao-2026-12-25/.
  3. Registrar o resultado em docs/plano-execucao-2026-12-25/EXECUCAO.md (arquivo novo: data, HEAD, PRs abertas, etapas a revalidar).
- **Escopo — NÃO fazer:** Não corrigir nada nesta etapa; não fechar nem comentar PR.
- **Arquivos/objetos esperados:** `docs/plano-execucao-2026-12-25/EXECUCAO.md` (novo).
- **Checklist de conclusão:**
  - [ ] `git rev-parse origin/main` registrado em EXECUCAO.md
  - [ ] Lista de PRs abertas (número, branch, arquivos) registrada em EXECUCAO.md
  - [ ] Resultado registrado em `EXECUCAO.md` + decisão de fluxo (seguir / reabrir a etapa de origem)
  - [ ] Inventário: parte de P-189, OBS-PRS-01 anotada (E001)
- **Evidência a anexar:** saída das leituras, com data · **Rollback:** não se aplica (só leitura) · **Se travar:** regra 11.

### E002 — Confirmar os acessos que as etapas exigem (GitHub, Vercel, banco da vitrine, leitura da origem)

- **Rastreio:** OBS-CONSOLE-08, OBS-DB-02, OBS-DEPLOY-01
- **Onda / ordem:** onda 0 · depois de E001 · paralelizável com nenhuma
- **Objetivo de negócio:** o dono sabe de antemão quais etapas dependem de um acesso que só ele pode conceder.
- **Tipo:** verificação · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-CONSOLE-08 (CONSOLE_DE_OPERACAO.md): O documento afirma, com data de 26/11: 5 tabelas, 9 funções, 1 política, 1 job de cron, RLS nas 5 tabelas e 16 migrations registradas (3 aplicadas à mão). Relacionados: OBS-DB-02, OBS-DEPLOY-01.
- **Escopo — fazer:**
  1. Só leitura: select count(*) from supabase_migrations.schema_migrations; → 16.
  2. Só leitura: select count(*) from pg_tables where schemaname='public' and tablename like 'premium_%' and rowsecurity; → 5; select count(*) from pg_policies where schemaname='public'; → 1; select count(*) from cron.job; → 1.
  3. Testar, só leitura: acesso ao GitHub pelo caminho autorizado do agente (listar PRs), leitura do time da Vercel (listar deployments do projeto), SELECT no banco da vitrine e GET na view pública da origem com a chave publishable.
  4. Para cada acesso que falhar, registrar em EXECUCAO.md o erro exato e a lista de etapas que ficam bloqueadas (Vercel: E005, E008, E130 a E132; banco: E052, E105 e as migrations; origem: E004).
- **Escopo — NÃO fazer:** Não pedir nem registrar valor de chave, senha ou token; não criar credencial.
- **Arquivos/objetos esperados:** `docs/plano-execucao-2026-12-25/EXECUCAO.md`.
- **Checklist de conclusão:**
  - [ ] EXECUCAO.md tem uma linha por acesso com `ok` ou o erro exato
  - [ ] Resultado registrado em `EXECUCAO.md` + decisão de fluxo (seguir / reabrir a etapa de origem)
  - [ ] Inventário: parte de OBS-CONSOLE-08, OBS-DB-02, OBS-DEPLOY-01 anotada (E002)
- **Evidência a anexar:** saída das leituras, com data · **Rollback:** não se aplica (só leitura) · **Se travar:** regra 11.

### E003 — Conferir a proteção da main e as regras fixas do dono

- **Rastreio:** OBS-RELEASE-01, P-189
- **Onda / ordem:** onda 0 · depois de E001 · paralelizável com nenhuma
- **Objetivo de negócio:** todo executor conhece as regras que valem acima deste plano antes de abrir a primeira PR.
- **Tipo:** verificação · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-RELEASE-01 (2026-09-22-release-operations.md): As linhas 26-28 afirmam que a main não possui proteção e que um build pode chegar à produção com Quality ou Database reprovado. Evidência: `docs/audit/2026-09-23-security-release-hardening.md:41`. Relacionados: P-189.
- **Escopo — fazer:**
  1. Só leitura: `gh api repos/adm01-debug/Promo_Brindes_Premium_V1/branches/main/protection --jq '.required_status_checks.contexts'` → contém verify e test.
  2. Ler AGENTS.md (fronteira dos dois bancos; onde fica o código), docs/governance/release-governance.json (D01 a D08 e os 13 gates) e a seção "Regras globais de execução" deste plano.
  3. Registrar em EXECUCAO.md os checks obrigatórios lidos na proteção da main.
- **Escopo — NÃO fazer:** Não alterar proteção de branch nem regras.
- **Arquivos/objetos esperados:** `AGENTS.md`, `docs/governance/release-governance.json`.
- **Checklist de conclusão:**
  - [ ] EXECUCAO.md lista os checks obrigatórios da main (esperado: verify e test)
  - [ ] Resultado registrado em `EXECUCAO.md` + decisão de fluxo (seguir / reabrir a etapa de origem)
  - [ ] Inventário: parte de OBS-RELEASE-01, P-189 anotada (E003)
- **Evidência a anexar:** saída das leituras, com data · **Rollback:** não se aplica (só leitura) · **Se travar:** regra 11.

### E004 — Achar a peça e o campo que param a réplica diária do catálogo

- **Rastreio:** OBS-REPLICA-01, OBS-OBSERV-02, P-42, P-124
- **Onda / ordem:** onda 0 · depois de E002 · paralelizável com nenhuma
- **Objetivo de negócio:** o dono fica sabendo qual produto do cadastro deixou a vitrine sem conferência desde 12/12.
- **Tipo:** verificação · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-REPLICA-01 (conferência de 31/12): Descobrir qual produto/campo viola o contrato (o log e o console só mostram a frase genérica), decidir a correção e voltar a ter execução diária verde. Evidência: `scripts/lib/catalog-source.mjs:74-116`. Relacionados: OBS-OBSERV-02, P-42, P-124.
- **Escopo — fazer:**
  1. Só leitura: rodar `npm run check:catalog-source` (esperado hoje: sai com código 1 e a frase genérica) e, em seguida, um único GET em /rest/v1/v_products_public com select das 9 colunas de SOURCE_COLUMNS, id=in.(os 8 IDs de src/lib/products.json), order=id.asc, limit=8, cabeçalhos (…).
  2. Só leitura: select last_status, last_attempt_at, last_success_at, left(last_error,80) from premium_catalog_sync_state; esperado: failed, tentativa do dia às 11:17 UTC, último sucesso em 11/12, erro igual à frase (confirma que o console mostra o motivo).
- **Escopo — NÃO fazer:** Não escrever na origem (somente leitura); não copiar para o repositório outros dados do cadastro.
- **Arquivos/objetos esperados:** `src/lib/products.json`.
- **Checklist de conclusão:**
  - [ ] npm run check:catalog-source → 'Source doufsxqlfjyuvxuezpln: 8 curated product IDs verified among <N> active public products. GET only; no database writes.'
  - [ ] select last_status, last_error is null, curated_count, last_success_at > now() - interval '26 hours' from premium_catalog_sync_state; → success / t / 8 / t
  - [ ] Resultado registrado em `EXECUCAO.md` + decisão de fluxo (seguir / reabrir a etapa de origem)
  - [ ] Inventário: parte de OBS-REPLICA-01, OBS-OBSERV-02, P-42, P-124 anotada (E004)
- **Evidência a anexar:** saída das leituras, com data · **Rollback:** não se aplica (só leitura) · **Se travar:** regra 11.

### E005 — Ler na Vercel por que não há deployment desde 04/12

- **Rastreio:** OBS-DEPLOY-01, P-191
- **Onda / ordem:** onda 0 · depois de E002 · paralelizável com nenhuma
- **Objetivo de negócio:** fica provado se um merge na main hoje chegaria ao site.
- **Tipo:** verificação · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** DP23
- **Contexto mínimo:** OBS-DEPLOY-01 (conferência de 31/12): O motivo não foi lido (o acesso ao time da Vercel foi recusado em 31/12). Sabe-se: produção está no commit da main (330c7aa, 30/11), a última prévia registrada é de 04/12 (PR #25) (…). Relacionados: P-191.
- **Escopo — fazer:**
  1. Verificação só leitura na Vercel (dono ou sessão com acesso ao time; projeto do alias promo-brindes-premium-v1.vercel.app): lista de deployments de 04/12 até hoje por branch (existem? cancelados? com erro?), Settings › Git (repositório conectado, Ignored Build Step, deploy de branches) (…).
  2. Registrar em docs/audit/<data>-vercel-deployments.md: o que foi lido, motivo encontrado, data e quem leu; sem token nem URL de bypass.
- **Escopo — NÃO fazer:** Não alterar configuração do projeto nesta etapa; não registrar token nem URL de bypass.
- **Arquivos/objetos esperados:** `docs/audit/<data>-vercel-deployments.md` (novo).
- **Checklist de conclusão:**
  - [ ] docs/audit/*-vercel-deployments.md existe com motivo, data e responsável
  - [ ] Resultado registrado em `EXECUCAO.md` + decisão de fluxo (seguir / reabrir a etapa de origem)
  - [ ] Inventário: parte de OBS-DEPLOY-01, P-191 anotada (E005)
- **Evidência a anexar:** saída das leituras, com data · **Rollback:** não se aplica (só leitura) · **Se travar:** regra 11.
