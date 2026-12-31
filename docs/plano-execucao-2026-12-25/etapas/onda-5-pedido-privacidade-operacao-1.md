# Onda 5: Caminho do pedido até o comercial, privacidade e operação — E105 a E113

Objetivo: O pedido fica completo no banco, é reenviado sozinho, pode ser apagado e a operação passa a ser avisada. Leia antes as [regras globais](../PLANO_200_ETAPAS.md#4-regras-globais-de-execução); as decisões DPnn estão em [DECISOES_PENDENTES.md](../DECISOES_PENDENTES.md).

Dependências (a seta aponta para a etapa que espera):

```mermaid
graph LR
  E002 --> E105 & E127 & E128 & E130
  E105 --> E106 & E115 & E118 & E121
  E006 --> E106 & E115 & E118 & E121 & E124 & E134
  E106 --> E107
  E107 --> E108 & E109
  E109 --> E110
  E110 --> E111
  E111 --> E112 & E113
  E113 --> E114
  E115 --> E116
  E116 --> E117
  E118 --> E119
  E119 --> E120
  E121 --> E122
  E122 --> E123
  E124 --> E125 & E126
  E013 --> E126
  E128 --> E129
  E130 --> E131
  E101 --> E132
  E008 --> E132
  E058 --> E133
  E129 --> E133
  E001 --> E135 & E140
  E120 --> E136 & E142
  E135 --> E136
  E046 --> E137
  E137 --> E138
  E138 --> E139
  E140 --> E141
  E112 --> E142
  E117 --> E142
```

### E105 — Conferir no banco que não há pedido gravado e quais colunas existem

- **Rastreio:** APV1-01, P-133, P-138, P-139, OBS-SLA-01, APV1-21, P-149
- **Onda / ordem:** onda 5 · depois de E002 · paralelizável com nenhuma
- **Objetivo de negócio:** as mudanças de banco seguintes não precisam migrar dado de cliente.
- **Tipo:** verificação · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** APV1-01 (backlog de aproveitamento, 28/11): Briefing estruturado (verba e escopo, evento, recebimento, flexibilidade, canal, logo). P-138 (critério 138 do plano de 23/09): Medir o SLA de atendimento (recebimento, primeira ação humana, proposta) separando horário útil e espera do cliente. P-139 (critério 139 do plano de 23/09): Reenvio automático e conciliação de pedidos que falharam na entrega ao comercial. Relacionados: P-149, P-133, OBS-SLA-01, APV1-21.
- **Escopo — fazer:**
  1. (APV1-01) Só leitura: `select count(*) from public.premium_briefings;` (esperado 0, envio desligado).
  2. (P-138) Só leitura: `select column_name from information_schema.columns where table_schema='public' and table_name='premium_briefings' order by ordinal_position;` → 20 colunas, nenhuma de primeira ação.
  3. (P-139) Só leitura: `select delivery_status, count(*) from public.premium_briefings group by 1;` → esperado 0 linhas (0 briefings no doc CONSOLE em 26/11); sem dado legado a tratar.
  4. (P-149) Só leitura: `select privilege_type from information_schema.role_table_grants where table_schema='public' and table_name='premium_briefings' and grantee='service_role' order by 1;` → INSERT, SELECT, UPDATE (sem DELETE).
- **Escopo — NÃO fazer:** Não corrigir nada nesta etapa; só ler e registrar.
- **Arquivos/objetos esperados:** `docs/plano-execucao-2026-12-25/EXECUCAO.md`.
- **Checklist de conclusão:**
  - [ ] Saída das quatro consultas registrada em docs/audit/<data>-banco-linha-de-base.md (só contagens e nomes de coluna)
  - [ ] Resultado registrado em `EXECUCAO.md` + decisão de fluxo (seguir / reabrir a etapa de origem)
  - [ ] Inventário: parte de APV1-01, P-133, P-138, P-139 anotada (E105)
- **Evidência a anexar:** saída das leituras, com data · **Rollback:** não se aplica (só leitura) · **Se travar:** regra 11.

### E106 — Preparar a migration dos campos estruturados do pedido

- **Rastreio:** APV1-01, P-133
- **Onda / ordem:** onda 5 · depois de E006, E105 · paralelizável com E117, E120, E123
- **Objetivo de negócio:** telefone, data do evento e canal deixam de existir só dentro de um texto.
- **Tipo:** migration-preparo · **Risco:** R3 · **Esforço:** M · **Aprovação humana:** sim
- **Decisão pendente:** DP20
- **Contexto mínimo:** APV1-01 (backlog de aproveitamento, 28/11): (1) Os campos estruturados (escopo da verba, data do evento, flexibilidade, canal, telefone, situação do logo) só são gravados concatenados no texto `message`. Evidência: `src/lib/briefing.ts:100-219`. Relacionados: P-133.
- **Escopo — fazer:**
  1. PR de preparação: migration aditiva (colunas nullable budget_scope, event_date, deadline_flexibility, contact_channel, phone, logo_status em premium_briefings + nova assinatura do RPC persist_premium_briefing) com script de volta e contratos pgTAP em supabase/tests/database/.
- **Escopo — NÃO fazer:** Não ligar a entrega ao receptor nem coletar dados reais (D05, D06); não copiar as faixas de preço do V1.
- **Arquivos/objetos esperados:** `supabase/migrations/<timestamp>_<slug>.sql` (novo).
- **Checklist de conclusão:**
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] rg -c 'budget_scope' supabase/migrations → ≥ 1
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Teste de banco local verde e instrução de volta na PR
  - [ ] Inventário: parte de APV1-01, P-133 anotada (E106)
- **Evidência a anexar:** PR com a migration, o teste de banco e a instrução de volta · **Rollback:** fechar ou reverter a PR; nada foi aplicado no banco · **Se travar:** regra 11.

### E107 — Aplicar no banco a migration dos campos estruturados

- **Rastreio:** APV1-01, P-133
- **Onda / ordem:** onda 5 · depois de E106 · paralelizável com nenhuma
- **Objetivo de negócio:** o banco passa a guardar o pedido completo para reenvio.
- **Tipo:** migration-aplicação · **Risco:** R3 · **Esforço:** P · **Aprovação humana:** sim
- **Decisão pendente:** DP20
- **Contexto mínimo:** APV1-01 (backlog de aproveitamento, 28/11): (1) Os campos estruturados (escopo da verba, data do evento, flexibilidade, canal, telefone, situação do logo) só são gravados concatenados no texto `message`. Evidência: `src/lib/briefing.ts:100-219`. Relacionados: P-133.
- **Escopo — fazer:**
  1. Aplicar a migration no banco premium depois do sim do dono (npm run db:migrate) e conferir em supabase_migrations.
- **Escopo — NÃO fazer:** Não ligar a entrega ao receptor nem coletar dados reais (D05, D06); não copiar as faixas de preço do V1.
- **Arquivos/objetos esperados:** banco da vitrine (objetos da migration preparada).
- **Checklist de conclusão:**
  - [ ] Estado anterior registrado (consulta ou leitura do painel, com data)
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] supabase test db --local → todos os contratos passam, incluindo has_column das 6 colunas novas
  - [ ] node scripts/audit-plan-scenarios.mjs → todos os cenários AUD passam
  - [ ] rg -c 'budget_scope' supabase/migrations → ≥ 1
  - [ ] Migration aplicada pelo fluxo oficial e conferida por consulta no banco
  - [ ] Contratos de banco verdes depois da aplicação
  - [ ] Inventário: parte de APV1-01, P-133 anotada (E107)
- **Evidência a anexar:** aprovação do dono, consulta antes e depois, id da migration · **Rollback:** aplicar a instrução de volta da PR de preparo (reverter a PR não desfaz o banco) · **Se travar:** regra 11.

### E108 — Rota grava e console mostra os campos estruturados

- **Rastreio:** APV1-01, P-133
- **Onda / ordem:** onda 5 · depois de E107 · paralelizável com E109, E113, E115
- **Objetivo de negócio:** o atendimento lê o pedido sem reinterpretar texto livre.
- **Tipo:** código-servidor · **Risco:** R2 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** P-133 (critério 133 do plano de 23/09): (a) Não existe receptor comercial escolhido nem homologado. (b) Arte e variantes fora por D02/D04. (c) Lacuna interna: telefone, data do evento, escopo da verba, flexibilidade (…). Evidência: `src/lib/briefing.ts:238-266`. Relacionados: APV1-01.
- **Escopo — fazer:**
  1. PR de runtime: src/app/api/briefings/route.ts:233-270 grava o payload; src/lib/operations-console.ts:49-67 e src/components/OperationsConsole.tsx mostram os campos estruturados na aba Leads.
- **Escopo — NÃO fazer:** O receptor nunca aponta para doufsxqlfjyuvxuezpln; não ligar BRIEFING_DELIVERY_ENABLED em produção; sem upload nem variantes.
- **Arquivos/objetos esperados:** `src/app/api/briefings/route.ts`, `src/lib/operations-console.ts`, `src/components/OperationsConsole.tsx`.
- **Checklist de conclusão:**
  - [ ] `git diff --stat` da PR mostra só os arquivos desta etapa
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário atualizado: APV1-01 → resolvido (E108)
- **Evidência a anexar:** PR, deploy e resposta real da rota · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E109 — Preparar a migration do reenvio (próxima tentativa, teto e leitura em lote)

- **Rastreio:** APV1-16, P-139
- **Onda / ordem:** onda 5 · depois de E107 · paralelizável com E108, E117, E120
- **Objetivo de negócio:** pedido que falhou na entrega passa a ter data para nova tentativa.
- **Tipo:** migration-preparo · **Risco:** R3 · **Esforço:** M · **Aprovação humana:** sim
- **Decisão pendente:** DP19
- **Contexto mínimo:** APV1-16 (backlog de aproveitamento, 28/11): Fila e recuperação operacional: outbox com reserva, espera, teto e consulta antes de reenvio incerto. P-139 (critério 139 do plano de 23/09): Reenvio automático e conciliação de pedidos que falharam na entrega ao comercial.
- **Escopo — fazer:**
  1. (APV1-16) PR de preparação: migration aditiva (next_attempt_at, contador com teto, RPC de reserva em lote para worker) + script de volta + pgTAP.
  2. (P-139) PR de preparo: migration com função `list_premium_briefings_to_deliver(p_limit)` só para service_role (filtra pendente, falha ou reserva vencida abaixo do teto), junto do payload de P-133; contratos novos em supabase/tests/database/premium_delivery_fencing.test.sql; instrução de volta.
- **Escopo — NÃO fazer:** Não ligar o envio em produção (D05); não reenviar 'para ver se funciona' sem consulta quando houver receptor.
- **Arquivos/objetos esperados:** `supabase/migrations/<timestamp>_<slug>.sql` (novo), `supabase/tests/database/premium_delivery_fencing.test.sql`.
- **Checklist de conclusão:**
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] rg -c "list_premium_briefings_to_deliver" supabase/migrations → ≥1
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Teste de banco local verde e instrução de volta na PR
  - [ ] Inventário: parte de APV1-16, P-139 anotada (E109)
- **Evidência a anexar:** PR com a migration, o teste de banco e a instrução de volta · **Rollback:** fechar ou reverter a PR; nada foi aplicado no banco · **Se travar:** regra 11.

### E110 — Aplicar no banco a migration do reenvio

- **Rastreio:** APV1-16, P-139
- **Onda / ordem:** onda 5 · depois de E109 · paralelizável com nenhuma
- **Objetivo de negócio:** o banco fica pronto para o reenvio automático.
- **Tipo:** migration-aplicação · **Risco:** R3 · **Esforço:** P · **Aprovação humana:** sim
- **Decisão pendente:** DP19
- **Contexto mínimo:** APV1-16 (backlog de aproveitamento, 28/11): Existem reserva com token, teto de tentativas, código de atendimento no 429 e liberação pelo console. Evidência: `src/app/api/briefings/route.ts:466-524`. Relacionados: P-139.
- **Escopo — fazer:**
  1. Aplicar a migration no banco premium após o sim do dono.
- **Escopo — NÃO fazer:** Não ligar o envio em produção (D05); não reenviar 'para ver se funciona' sem consulta quando houver receptor.
- **Arquivos/objetos esperados:** banco da vitrine (objetos da migration preparada).
- **Checklist de conclusão:**
  - [ ] Estado anterior registrado (consulta ou leitura do painel, com data)
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] Migration aplicada pelo fluxo oficial e conferida por consulta no banco
  - [ ] Contratos de banco verdes depois da aplicação
  - [ ] Inventário: parte de APV1-16, P-139 anotada (E110)
- **Evidência a anexar:** aprovação do dono, consulta antes e depois, id da migration · **Rollback:** aplicar a instrução de volta da PR de preparo (reverter a PR não desfaz o banco) · **Se travar:** regra 11.

### E111 — Reenvio automático de pedidos pendentes

- **Rastreio:** P-139, APV1-16
- **Onda / ordem:** onda 5 · depois de E110 · paralelizável com E115, E117, E118
- **Objetivo de negócio:** nenhum pedido fica parado esperando o comprador clicar de novo.
- **Tipo:** código-servidor · **Risco:** R3 · **Esforço:** G · **Aprovação humana:** sim
- **Decisão pendente:** DP19
- **Contexto mínimo:** P-139 (critério 139 do plano de 23/09): Reenvio automático e conciliação de pedidos que falharam na entrega ao comercial. APV1-16 (backlog de aproveitamento, 28/11): Fila e recuperação operacional: outbox com reserva, espera, teto e consulta antes de reenvio incerto.
- **Escopo — fazer:**
  1. (P-139) PR: extrair a entrega de src/app/api/briefings/route.ts:451-527 para src/lib/briefing-delivery.ts e criar rota interna autenticada acionada por agendador a cada 5 minutos, reusando claim/record `_v2`.
  2. (APV1-16) PR de worker: rota protegida por segredo em src/app/api/ ou job agendado que reserva pendentes, envia com a mesma assinatura do POST, lê Retry-After e grava a próxima tentativa; receptor simulado nos cenários de scripts/audit-plan-scenarios.mjs (429, timeout, 5xx, aceite sem registro).
- **Escopo — NÃO fazer:** Não ligar a entrega em produção (continua desligada até o gate do receptor); segredo só em variável do ambiente.
- **Arquivos/objetos esperados:** `src/app/api/briefings/route.ts`, `scripts/audit-plan-scenarios.mjs`, `src/lib/briefing-delivery.ts` (novo).
- **Checklist de conclusão:**
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] node scripts/audit-plan-scenarios.mjs → todos passam, incluindo o cenário de reenvio sem navegador
  - [ ] node scripts/audit-plan-scenarios.mjs → cenários novos de 429 com Retry-After e de timeout passam
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário: parte de P-139, APV1-16 anotada (E111)
- **Evidência a anexar:** PR, deploy e resposta real da rota · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E112 — Console: "voltar para a fila" aciona o reenvio e mostra a próxima tentativa

- **Rastreio:** APV1-16
- **Onda / ordem:** onda 5 · depois de E111 · paralelizável com E113, E115, E118
- **Objetivo de negócio:** o operador vê quando o pedido será reenviado.
- **Tipo:** código-front · **Risco:** R1 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** APV1-16 (backlog de aproveitamento, 28/11): Existem reserva com token, teto de tentativas, código de atendimento no 429 e liberação pelo console. Evidência: `src/app/api/briefings/route.ts:466-524`.
- **Escopo — fazer:**
  1. PR do console: 'Reenfileirar' passa a acionar o worker e a mostrar a próxima tentativa (src/lib/operations-console.ts, src/components/OperationsConsole.tsx).
- **Escopo — NÃO fazer:** Não ligar o envio em produção (D05); não reenviar 'para ver se funciona' sem consulta quando houver receptor.
- **Arquivos/objetos esperados:** `src/lib/operations-console.ts`, `src/components/OperationsConsole.tsx`.
- **Checklist de conclusão:**
  - [ ] `git diff --stat` da PR mostra só os arquivos desta etapa
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário: parte de APV1-16 anotada (E112)
- **Evidência a anexar:** PR, deploy e captura do comportamento no ar · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E113 — Receptor simulado para testar assinatura, repetição e recusa

- **Rastreio:** P-184
- **Onda / ordem:** onda 5 · depois de E111 · paralelizável com E108, E112, E118
- **Objetivo de negócio:** a entrega é testada a cada mudança sem depender de sistema externo.
- **Tipo:** teste · **Risco:** R1 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** P-184 (critério 184 do plano de 23/09): A matriz mínima está escrita e nunca rodou: não há homologação nem receptor. Evidência: `docs/OPERACAO_COMERCIAL_E_SLA.md:78-84`.
- **Escopo — fazer:**
  1. PR: receptor simulado de teste em scripts/tests/ que confere assinatura, repetição e recusa, usado no CI.
- **Escopo — NÃO fazer:** Só dados sintéticos; nunca com a entrega ligada em produção; receptor nunca é a origem.
- **Arquivos/objetos esperados:** `scripts/tests/<arquivo>` (novo).
- **Checklist de conclusão:**
  - [ ] `ls scripts/tests/*receptor*` → arquivo novo
  - [ ] Teste passa no CI (run registrado)
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Run na `main` com o teste ou passo novo executado (link)
  - [ ] Inventário: parte de P-184 anotada (E113)
- **Evidência a anexar:** link da PR e do run com o teste executado · **Rollback:** reverter a PR · **Se travar:** regra 11.
