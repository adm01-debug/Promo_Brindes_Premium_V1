# Onda 5: Caminho do pedido até o comercial, privacidade e operação — E114 a E123

Objetivo: O pedido fica completo no banco, é reenviado sozinho, pode ser apagado e a operação passa a ser avisada. Leia antes as [regras globais](../PLANO_200_ETAPAS.md#4-regras-globais-de-execução); as decisões DPnn estão em [DECISOES_PENDENTES.md](../DECISOES_PENDENTES.md).

### E114 — Consultar o receptor antes de reenviar pedido em estado incerto

- **Rastreio:** P-139, APV1-16
- **Onda / ordem:** onda 5 · depois de E113 · paralelizável com E121, E123, E124
- **Objetivo de negócio:** um pedido nunca vira dois negócios no comercial.
- **Tipo:** código-servidor · **Risco:** R2 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** DP01
- **Contexto mínimo:** P-139 (critério 139 do plano de 23/09): Reenvio automático e conciliação de pedidos que falharam na entrega ao comercial. APV1-16 (backlog de aproveitamento, 28/11): Fila e recuperação operacional: outbox com reserva, espera, teto e consulta antes de reenvio incerto.
- **Escopo — fazer:**
  1. (P-139) PR: conciliação — consulta autenticada ao receptor por protocolo e chave antes de reenviar item incerto, bloqueio quando o hash diverge, registro de ator/horário/resultado sem texto livre e resumo diário na aba Situação (src/lib/operations-console.ts readConsoleStatus).
  2. (APV1-16) Depois do receptor definido (APV1-15): consulta por protocolo antes de reenviar caso incerto, em staging.
- **Escopo — NÃO fazer:** Não ligar BRIEFING_DELIVERY_ENABLED em produção antes de receptor homologado; não restaurar RPCs sem token de reserva; nenhum botão administrativo no site público.
- **Arquivos/objetos esperados:** `src/lib/operations-console.ts`.
- **Checklist de conclusão:**
  - [ ] node scripts/audit-plan-scenarios.mjs → todos passam, incluindo o cenário de reenvio sem navegador
  - [ ] supabase test db --local → passa
  - [ ] supabase test db --local → contratos novos de espera e teto passam
  - [ ] node scripts/audit-plan-scenarios.mjs → cenários novos de 429 com Retry-After e de timeout passam
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário atualizado: APV1-16 → resolvido (E114)
- **Evidência a anexar:** PR, deploy e resposta real da rota · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E115 — Preparar a migration da qualificação com motivo e do horário da primeira ação

- **Rastreio:** OBS-SLA-01, P-138
- **Onda / ordem:** onda 5 · depois de E006, E105 · paralelizável com E108, E111, E112
- **Objetivo de negócio:** cada pedido passa a registrar por que foi qualificado ou encerrado e quando foi atendido.
- **Tipo:** migration-preparo · **Risco:** R3 · **Esforço:** M · **Aprovação humana:** sim
- **Decisão pendente:** DP19
- **Contexto mínimo:** OBS-SLA-01 (OPERACAO_COMERCIAL_E_SLA.md): Qualificação do pedido com motivo e autor, como exige o contrato operacional. P-138 (critério 138 do plano de 23/09): Medir o SLA de atendimento (recebimento, primeira ação humana, proposta) separando horário útil e espera do cliente.
- **Escopo — fazer:**
  1. (OBS-SLA-01) PR de preparo: migration com `status_reason` (lista fechada por check), `status_changed_at` e os resultados que faltam (ou o mapeamento documentado para os três atuais), pgTAP e instrução de volta.
  2. (P-138) PR de preparo: migration com `first_action_at timestamptz` preenchida na primeira saída de `received`, pgTAP e instrução de volta.
- **Escopo — NÃO fazer:** Sem inferir porte ou qualidade por e-mail, domínio ou aparelho (docs/OPERACAO_COMERCIAL_E_SLA.md:26); motivo interno nunca aparece em tela pública.
- **Arquivos/objetos esperados:** `supabase/migrations/<timestamp>_<slug>.sql` (novo).
- **Checklist de conclusão:**
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] rg -c 'status_reason' src/lib/operations-console.ts → ≥1
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Teste de banco local verde e instrução de volta na PR
  - [ ] Inventário: parte de OBS-SLA-01, P-138 anotada (E115)
- **Evidência a anexar:** PR com a migration, o teste de banco e a instrução de volta · **Rollback:** fechar ou reverter a PR; nada foi aplicado no banco · **Se travar:** regra 11.

### E116 — Aplicar no banco a migration da qualificação

- **Rastreio:** OBS-SLA-01, P-138
- **Onda / ordem:** onda 5 · depois de E115 · paralelizável com nenhuma
- **Objetivo de negócio:** o banco aceita os estados que o contrato operacional exige.
- **Tipo:** migration-aplicação · **Risco:** R3 · **Esforço:** P · **Aprovação humana:** sim
- **Decisão pendente:** DP19
- **Contexto mínimo:** OBS-SLA-01 (OPERACAO_COMERCIAL_E_SLA.md): O console grava recebido, qualificado ou encerrado. O contrato operacional exige resultado com código de razão e autor humano, e os resultados precisa de informação e (…). Evidência: `supabase/migrations/20260922110900_create_premium_site_core.sql:43`. Relacionados: P-138.
- **Escopo — fazer:**
  1. Aplicação no premium (passo separado).
- **Escopo — NÃO fazer:** Sem inferir porte ou qualidade por e-mail, domínio ou aparelho (docs/OPERACAO_COMERCIAL_E_SLA.md:26); motivo interno nunca aparece em tela pública.
- **Arquivos/objetos esperados:** banco da vitrine (objetos da migration preparada).
- **Checklist de conclusão:**
  - [ ] Estado anterior registrado (consulta ou leitura do painel, com data)
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] Migration aplicada pelo fluxo oficial e conferida por consulta no banco
  - [ ] Contratos de banco verdes depois da aplicação
  - [ ] Inventário: parte de OBS-SLA-01, P-138 anotada (E116)
- **Evidência a anexar:** aprovação do dono, consulta antes e depois, id da migration · **Rollback:** aplicar a instrução de volta da PR de preparo (reverter a PR não desfaz o banco) · **Se travar:** regra 11.

### E117 — Console exige motivo e destaca pedido sem primeira ação

- **Rastreio:** OBS-SLA-01, P-138
- **Onda / ordem:** onda 5 · depois de E116 · paralelizável com E106, E109, E111
- **Objetivo de negócio:** a coordenação vê os pedidos que estão esperando atendimento.
- **Tipo:** código-front · **Risco:** R1 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-SLA-01 (OPERACAO_COMERCIAL_E_SLA.md): Qualificação do pedido com motivo e autor, como exige o contrato operacional. P-138 (critério 138 do plano de 23/09): Medir o SLA de atendimento (recebimento, primeira ação humana, proposta) separando horário útil e espera do cliente.
- **Escopo — fazer:**
  1. (OBS-SLA-01) PR: src/lib/console-validation.mjs (isBriefingStatus), src/lib/operations-console.ts (setBriefingStatus) e src/components/OperationsConsole.tsx exigem o motivo; casos em scripts/tests/console-operations.test.mjs e tests/console.spec.ts.
  2. (OBS-SLA-01) PR só de docs: alinhar a tabela de estados de docs/OPERACAO_COMERCIAL_E_SLA.md:38-49 ao que o banco aceita.
  3. (P-138) PR: src/lib/operations-console.ts (readConsoleStatus) e src/components/OperationsConsole.tsx mostram pedidos sem primeira ação há mais de 1 dia útil; caso novo em scripts/tests/console-operations.test.mjs.
- **Escopo — NÃO fazer:** Sem inferir porte ou qualidade por e-mail, domínio ou aparelho (docs/OPERACAO_COMERCIAL_E_SLA.md:26); motivo interno nunca aparece em tela pública.
- **Arquivos/objetos esperados:** `src/lib/console-validation.mjs`, `src/lib/operations-console.ts`, `src/components/OperationsConsole.tsx`, `scripts/tests/console-operations.test.mjs`.
- **Checklist de conclusão:**
  - [ ] supabase test db --local → passa
  - [ ] npm run test:console-operations → passa
  - [ ] npm run test:console-operations → passa com o caso novo
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário atualizado: OBS-SLA-01 → resolvido (E117)
- **Evidência a anexar:** PR, deploy e captura do comportamento no ar · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E118 — Preparar a migration de exclusão por protocolo e expurgo por prazo

- **Rastreio:** APV1-21, P-149
- **Onda / ordem:** onda 5 · depois de E006, E105 · paralelizável com E111–E113
- **Objetivo de negócio:** passa a existir forma de apagar os dados de contato de quem pedir.
- **Tipo:** migration-preparo · **Risco:** R3 · **Esforço:** M · **Aprovação humana:** sim
- **Decisão pendente:** DP02
- **Contexto mínimo:** APV1-21 (backlog de aproveitamento, 28/11): Retenção e pedido de exclusão de dados de contato, rastreável e com nova tentativa. P-149 (critério 149 do plano de 23/09): Atendimento a titulares: canal, responsável e pedido de teste rastreável (acesso, correção, exclusão).
- **Escopo — fazer:**
  1. (APV1-21) PR de preparação: migration com função de anonimização por protocolo e rotina agendada de expiração + script de volta + pgTAP (titular errado não apaga; falha não declara conclusão).
  2. (P-149) PR de preparo: migration com funções privadas (só service_role) para apagar um pedido pelo protocolo e para expurgar encerrados além do prazo aprovado, gravando a execução em premium_maintenance_state; pgTAP e instrução de volta.
- **Escopo — NÃO fazer:** Não apagar dados reais sem pedido registrado; não ligar o envio antes do prazo decidido (D06).
- **Arquivos/objetos esperados:** `supabase/migrations/<timestamp>_<slug>.sql` (novo).
- **Checklist de conclusão:**
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] `git diff --stat` da PR mostra só os arquivos desta etapa
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Teste de banco local verde e instrução de volta na PR
  - [ ] Inventário: parte de APV1-21, P-149 anotada (E118)
- **Evidência a anexar:** PR com a migration, o teste de banco e a instrução de volta · **Rollback:** fechar ou reverter a PR; nada foi aplicado no banco · **Se travar:** regra 11.

### E119 — Aplicar no banco a migration de exclusão e expurgo

- **Rastreio:** APV1-21, P-149
- **Onda / ordem:** onda 5 · depois de E118 · paralelizável com nenhuma
- **Objetivo de negócio:** o prazo de guarda aprovado passa a ser cumprido pelo banco.
- **Tipo:** migration-aplicação · **Risco:** R3 · **Esforço:** P · **Aprovação humana:** sim
- **Decisão pendente:** DP02
- **Contexto mínimo:** APV1-21 (backlog de aproveitamento, 28/11): Só existe a limpeza automática dos registros de limite de envio. Não há prazo de retenção para os pedidos (contato), nem ação para apagar ou anonimizar o pedido de um titular, nem (…). Evidência: `src/lib/operations-console.ts:650-661`. Relacionados: P-149.
- **Escopo — fazer:**
  1. Aplicar a migration no banco premium após o sim do dono.
- **Escopo — NÃO fazer:** Não apagar dados reais sem pedido registrado; não ligar o envio antes do prazo decidido (D06).
- **Arquivos/objetos esperados:** banco da vitrine (objetos da migration preparada).
- **Checklist de conclusão:**
  - [ ] Estado anterior registrado (consulta ou leitura do painel, com data)
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] Migration aplicada pelo fluxo oficial e conferida por consulta no banco
  - [ ] Contratos de banco verdes depois da aplicação
  - [ ] Inventário: parte de APV1-21, P-149 anotada (E119)
- **Evidência a anexar:** aprovação do dono, consulta antes e depois, id da migration · **Rollback:** aplicar a instrução de volta da PR de preparo (reverter a PR não desfaz o banco) · **Se travar:** regra 11.

### E120 — Console: ação de apagar dados de contato por protocolo

- **Rastreio:** APV1-21, P-149
- **Onda / ordem:** onda 5 · depois de E119 · paralelizável com E106, E109, E121
- **Objetivo de negócio:** o pedido de um titular é atendido em minutos, com registro.
- **Tipo:** código-front · **Risco:** R2 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** DP02
- **Contexto mínimo:** APV1-21 (backlog de aproveitamento, 28/11): Retenção e pedido de exclusão de dados de contato, rastreável e com nova tentativa. P-149 (critério 149 do plano de 23/09): Atendimento a titulares: canal, responsável e pedido de teste rastreável (acesso, correção, exclusão).
- **Escopo — fazer:**
  1. (APV1-21) PR do console: ação 'Apagar dados de contato' com confirmação por protocolo e registro sem conteúdo pessoal (src/lib/operations-console.ts, src/components/OperationsConsole.tsx, scripts/tests/console-operations.test.mjs).
  2. (P-149) PR: ação no console (src/lib/operations-console.ts runConsoleAction) para atender exclusão pelo protocolo, com confirmação digitada, e canal publicado em src/app/privacidade/page.tsx.
- **Escopo — NÃO fazer:** Não registrar conteúdo pessoal no histórico da ação; exigir confirmação digitada.
- **Arquivos/objetos esperados:** `src/lib/operations-console.ts`, `src/components/OperationsConsole.tsx`, `scripts/tests/console-operations.test.mjs`, `src/app/privacidade/page.tsx`.
- **Checklist de conclusão:**
  - [ ] npm run test:console-operations → passa com o caso novo
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário: parte de APV1-21, P-149 anotada (E120)
- **Evidência a anexar:** PR, deploy e captura do comportamento no ar · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E121 — Preparar a migration da versão do aviso de privacidade no pedido

- **Rastreio:** OBS-ARQ-03
- **Onda / ordem:** onda 5 · depois de E006, E105 · paralelizável com E114, E120, E124
- **Objetivo de negócio:** cada pedido guarda qual versão do aviso o cliente viu.
- **Tipo:** migration-preparo · **Risco:** R3 · **Esforço:** P · **Aprovação humana:** sim
- **Decisão pendente:** DP02
- **Contexto mínimo:** OBS-ARQ-03 (ARQUITETURA_E_INTEGRACAO.md): O documento de arquitetura ainda mostra o formato proposto (request_id, contact{}, variant_id, privacy_notice_version). Evidência: `src/lib/briefing.ts:238-266`.
- **Escopo — fazer:**
  1. Depois de P-147 (política aprovada com versão): PR de preparo com migration `privacy_notice_version text` em premium_briefings e na função de persistência, pgTAP e instrução de volta.
- **Escopo — NÃO fazer:** Não inventar versão antes de a política existir; variant_id continua fora (D02).
- **Arquivos/objetos esperados:** `supabase/migrations/<timestamp>_<slug>.sql` (novo).
- **Checklist de conclusão:**
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] rg -c 'privacy_notice_version' supabase/migrations src → ≥2
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Teste de banco local verde e instrução de volta na PR
  - [ ] Inventário: parte de OBS-ARQ-03 anotada (E121)
- **Evidência a anexar:** PR com a migration, o teste de banco e a instrução de volta · **Rollback:** fechar ou reverter a PR; nada foi aplicado no banco · **Se travar:** regra 11.

### E122 — Aplicar no banco a migration da versão do aviso

- **Rastreio:** OBS-ARQ-03
- **Onda / ordem:** onda 5 · depois de E121 · paralelizável com nenhuma
- **Objetivo de negócio:** o banco passa a exigir a versão do aviso.
- **Tipo:** migration-aplicação · **Risco:** R3 · **Esforço:** P · **Aprovação humana:** sim
- **Decisão pendente:** DP02
- **Contexto mínimo:** OBS-ARQ-03 (ARQUITETURA_E_INTEGRACAO.md): O documento de arquitetura ainda mostra o formato proposto (request_id, contact{}, variant_id, privacy_notice_version). Evidência: `src/lib/briefing.ts:238-266`.
- **Escopo — fazer:**
  1. Aplicação no premium (passo separado).
- **Escopo — NÃO fazer:** Não inventar versão antes de a política existir; variant_id continua fora (D02).
- **Arquivos/objetos esperados:** banco da vitrine (objetos da migration preparada).
- **Checklist de conclusão:**
  - [ ] Estado anterior registrado (consulta ou leitura do painel, com data)
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] Migration aplicada pelo fluxo oficial e conferida por consulta no banco
  - [ ] Contratos de banco verdes depois da aplicação
  - [ ] Inventário: parte de OBS-ARQ-03 anotada (E122)
- **Evidência a anexar:** aprovação do dono, consulta antes e depois, id da migration · **Rollback:** aplicar a instrução de volta da PR de preparo (reverter a PR não desfaz o banco) · **Se travar:** regra 11.

### E123 — Rota exige e grava a versão do aviso de privacidade

- **Rastreio:** OBS-ARQ-03
- **Onda / ordem:** onda 5 · depois de E122 · paralelizável com E106, E114, E124
- **Objetivo de negócio:** fica provado o que foi informado a cada cliente.
- **Tipo:** código-servidor · **Risco:** R2 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-ARQ-03 (ARQUITETURA_E_INTEGRACAO.md): O documento de arquitetura ainda mostra o formato proposto (request_id, contact{}, variant_id, privacy_notice_version). Evidência: `src/lib/briefing.ts:238-266`.
- **Escopo — fazer:**
  1. PR de runtime: src/lib/briefing.ts e src/app/api/briefings/route.ts exigem e gravam a versão; cenário em scripts/audit-plan-scenarios.mjs e docs/CONTRATO_BRIEFING_V1.md.
- **Escopo — NÃO fazer:** Não inventar versão antes de a política existir; variant_id continua fora (D02).
- **Arquivos/objetos esperados:** `src/lib/briefing.ts`, `src/app/api/briefings/route.ts`, `scripts/audit-plan-scenarios.mjs`.
- **Checklist de conclusão:**
  - [ ] rg -c 'privacy_notice_version' supabase/migrations src → ≥2
  - [ ] supabase test db --local → passa
  - [ ] node scripts/audit-plan-scenarios.mjs → todos passam
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário atualizado: OBS-ARQ-03 → resolvido (E123)
- **Evidência a anexar:** PR, deploy e resposta real da rota · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.
