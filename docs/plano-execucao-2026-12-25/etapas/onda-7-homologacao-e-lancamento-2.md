# Onda 7: Homologação, pilotos e requisitos de lançamento — E184 a E190

Objetivo: Ambiente de teste, pilotos e os treze requisitos de lançamento com prova. Leia antes as [regras globais](../PLANO_200_ETAPAS.md#4-regras-globais-de-execução); as decisões DPnn estão em [DECISOES_PENDENTES.md](../DECISOES_PENDENTES.md).

### E184 — Piloto com compradores

- **Rastreio:** P-188, APV1-27
- **Onda / ordem:** onda 7 · depois de E159, E178 · paralelizável com E180, E183, E185
- **Objetivo de negócio:** compradores concluem as tarefas principais antes da abertura.
- **Tipo:** coleta-evidência · **Risco:** R0 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** DP17
- **Contexto mínimo:** P-188 (critério 188 do plano de 23/09): Piloto com compradores em tarefas representativas. APV1-27 (backlog de aproveitamento, 28/11): Primeiro resultado no mobile: topo compacto, filtros em painel, contagem junto dos produtos.
- **Escopo — fazer:**
  1. (P-188) PR só de docs: roteiro com 4 tarefas e critérios de sucesso em docs/audit/<AAAA-MM-DD>-piloto-compradores.md.
  2. (P-188) Coleta com pessoas nomeadas: sessões e achados por tarefa, sem dado pessoal no repositório.
  3. (P-188) PR por problema crítico de compreensão ou conclusão corrigido.
  4. (APV1-27) Coleta de evidência no piloto de compradores (gate buyer-pilot): tempo para achar uma peça no celular antes e depois.
- **Escopo — NÃO fazer:** Sem coletar contato pelo site durante o piloto; sem promessa de preço ou prazo.
- **Arquivos/objetos esperados:** `docs/audit/<data>-piloto-compradores.md` (novo).
- **Checklist de conclusão:**
  - [ ] ls docs/audit/*-piloto-compradores.md → 1 arquivo com ≥5 sessões e taxa de conclusão por tarefa
  - [ ] rg -c '^\.catalog-count \{' src/app/globals.css → 1
  - [ ] npx playwright test tests/storefront.spec.ts -g 'mobile compacto' → passa nos 3 navegadores
  - [ ] Registro arquivado no caminho indicado, sem dado pessoal, e PR mergeada
  - [ ] Inventário atualizado: APV1-27 → resolvido (E184)
- **Evidência a anexar:** arquivo de registro sem dado pessoal e link da PR · **Rollback:** reverter a PR do registro · **Se travar:** regra 11.

### E185 — Simular atribuição, ausência e redistribuição no receptor

- **Rastreio:** P-135
- **Onda / ordem:** onda 7 · depois de E180 · paralelizável com E184, E186, E187
- **Objetivo de negócio:** pedido não fica sem dono quando o vendedor está ausente.
- **Tipo:** coleta-evidência · **Risco:** R2 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** DP01
- **Contexto mínimo:** P-135 (critério 135 do plano de 23/09): A regra está decidida no papel e, pelo próprio documento, mora no receptor — que não existe. No premium não há coluna de responsável nem histórico de transferência. Evidência: `docs/OPERACAO_COMERCIAL_E_SLA.md:36`.
- **Escopo — fazer:**
  1. Implementar o rodízio no receptor homologado (fora deste repositório) com assigned_at, responsável, regra aplicada e transferências.
  2. Simular na homologação: fila sem vendedor, ausência, redistribuição e reenvio com o mesmo protocolo (docs/OPERACAO_COMERCIAL_E_SLA.md:82) e registrar em docs/audit/<AAAA-MM-DD>-atribuicao-staging.md com protocolos sintéticos.
- **Escopo — NÃO fazer:** Não criar lógica de atribuição dentro da vitrine nem gravar na origem; nomes de pessoas não entram no repositório público.
- **Arquivos/objetos esperados:** `docs/OPERACAO_COMERCIAL_E_SLA.md`, `docs/audit/<data>-atribuicao-staging.md` (novo).
- **Checklist de conclusão:**
  - [ ] ls docs/audit/*-atribuicao-staging.md → 1 arquivo com os 4 cenários e resultado por protocolo
  - [ ] Registro arquivado no caminho indicado, sem dado pessoal, e PR mergeada
  - [ ] Inventário atualizado: P-135 → resolvido (E185)
- **Evidência a anexar:** arquivo de registro sem dado pessoal e link da PR · **Rollback:** reverter a PR do registro · **Se travar:** regra 11.

### E186 — Medir o prazo de atendimento por quatro semanas

- **Rastreio:** P-138
- **Onda / ordem:** onda 7 · depois de E183 · paralelizável com E185, E187, E188
- **Objetivo de negócio:** a promessa de prazo de resposta passa a ter base medida.
- **Tipo:** coleta-evidência · **Risco:** R0 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** DP19
- **Contexto mínimo:** P-138 (critério 138 do plano de 23/09): Nada mede. O banco só guarda created_at e delivered_at; a troca de situação no console não grava horário nem autor; não há calendário útil nem painel. Evidência: `src/lib/operations-console.ts:538-569`.
- **Escopo — fazer:**
  1. No receptor: configurar horário útil e feriados; medir 4 semanas e registrar em docs/audit/<AAAA-MM-DD>-sla-piloto.md (tempo interno, espera do cliente e indisponibilidade técnica separados).
- **Escopo — NÃO fazer:** Nenhuma promessa pública de prazo antes de 4 semanas estáveis (docs/OPERACAO_COMERCIAL_E_SLA.md:58); sem ferramenta de analytics de terceiros.
- **Arquivos/objetos esperados:** `docs/audit/<data>-sla-piloto.md` (novo).
- **Checklist de conclusão:**
  - [ ] supabase test db --local → passa
  - [ ] npm run test:console-operations → passa com o caso novo
  - [ ] ls docs/audit/*-sla-piloto.md → 1 arquivo com 4 semanas e as três parcelas de tempo
  - [ ] Registro arquivado no caminho indicado, sem dado pessoal, e PR mergeada
  - [ ] Inventário atualizado: P-138 → resolvido (E186)
- **Evidência a anexar:** arquivo de registro sem dado pessoal e link da PR · **Rollback:** reverter a PR do registro · **Se travar:** regra 11.

### E187 — Marcar como comprovados os requisitos do receptor, da conciliação e dos pilotos

- **Rastreio:** P-117, P-118, P-139, P-140, P-188, APV1-15
- **Onda / ordem:** onda 7 · depois de E180, E183, E184 · paralelizável com E185, E186, E188
- **Objetivo de negócio:** os requisitos de lançamento ligados ao comercial saem de bloqueado com prova.
- **Tipo:** docs · **Risco:** R3 · **Esforço:** P · **Aprovação humana:** sim
- **Decisão pendente:** DP01
- **Contexto mínimo:** P-117 (critério 117 do plano de 23/09): Envio real do briefing no backend com idempotência e proteção contra abuso. P-118 (critério 118 do plano de 23/09): Resposta confiável: protocolo só após confirmação persistida, com retry e conciliação. APV1-15 (backlog de aproveitamento, 28/11): Confirmação confiável de recebimento: protocolo salvo distinto de oportunidade entregue. Relacionados: P-140, P-188, P-139.
- **Escopo — fazer:**
  1. (P-117) PR de governança (aprovada pelo dono): gate approved-crm-receiver para proven; só então ligar o envio em PR separada de configuração.
  2. (P-118) PR de governança (aprovada pelo dono): gate failure-reconciliation para proven.
  3. (APV1-15) PR de documentação: gates approved-crm-receiver e named-commercial-owner com evidência em docs/governance/release-governance.json.
  4. (P-140) PR: mudar o gate seller-pilot para proven com o arquivo de evidência e atualizar o critério 140.
  5. (P-188) PR: gate buyer-pilot → proven com a evidência; Atualizar status/audit do critério 188 em src/lib/plan.json e regenerar docs/PLANO_200_ETAPAS.md/.csv com `node scripts/generate-plan.mjs` (1 PR só de plano).
- **Escopo — NÃO fazer:** Não ligar a entrega em produção nesta etapa; não marcar gate sem arquivo de evidência.
- **Arquivos/objetos esperados:** `docs/governance/release-governance.json`, `src/lib/plan.json`, `docs/PLANO_200_ETAPAS.md`, `scripts/generate-plan.mjs`.
- **Checklist de conclusão:**
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] `npm run check:governance` → passa
  - [ ] Cada gate alterado tem `evidence` apontando arquivo existente em docs/audit/
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário atualizado: P-117, P-139, APV1-15, P-118, P-140, P-188 → resolvido (E187)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E188 — Marcar como comprovados os requisitos de privacidade

- **Rastreio:** P-116, P-146, P-147, P-149
- **Onda / ordem:** onda 7 · depois de E134, E136 · paralelizável com E177, E186, E187
- **Objetivo de negócio:** os três requisitos de privacidade saem de bloqueado com prova.
- **Tipo:** docs · **Risco:** R3 · **Esforço:** P · **Aprovação humana:** sim
- **Decisão pendente:** DP02
- **Contexto mínimo:** P-116 (critério 116 do plano de 23/09): Validar o formulário de produção: dados indispensáveis, aviso de privacidade e finalidade com o comercial. P-147 (critério 147 do plano de 23/09): Política de privacidade da versão comercial aprovada e publicada. Relacionados: P-146, P-149.
- **Escopo — fazer:**
  1. (P-116) PR de governança (aprovada pelo dono): gates legal-controller, privacy-channel e privacy-policy para proven com evidência.
  2. (P-147) Coleta: aprovação nominal registrada em docs/audit/<AAAA-MM-DD>-politica-privacidade.md; gate privacy-policy → proven.
- **Escopo — NÃO fazer:** Não ligar BRIEFING_DELIVERY_ENABLED. Não publicar CNPJ ou contato sem o dono informar. Não redigir parecer jurídico.
- **Arquivos/objetos esperados:** `docs/audit/<data>-politica-privacidade.md` (novo).
- **Checklist de conclusão:**
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] `npm run check:governance` → passa
  - [ ] Gates legal-controller, privacy-channel e privacy-policy com `evidence` apontando arquivo existente
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário atualizado: P-149, P-147, P-116, P-146 → resolvido (E188)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E189 — Configurar o domínio comercial e registrar os ambientes

- **Rastreio:** P-191, P-154
- **Onda / ordem:** onda 7 · depois de E078, E178 · paralelizável com nenhuma
- **Objetivo de negócio:** o site ganha o endereço definitivo, ainda fora dos buscadores.
- **Tipo:** config-painel · **Risco:** R3 · **Esforço:** P · **Aprovação humana:** sim
- **Decisão pendente:** DP03
- **Contexto mínimo:** P-191 (critério 191 do plano de 23/09): (a) Não existe homologação com banco próprio; o código só aceita um projeto de banco (o de produção), então a prévia usa o mesmo banco. (b) Domínio comercial não definido. Evidência: `src/lib/site-database.ts:12-13`. Relacionados: P-154.
- **Escopo — fazer:**
  1. Domínio: dono informa o domínio; configurar DNS e certificado; PROMO_PREMIUM_SITE_URL só em production; indexação continua desligada (P-156).
  2. Registrar em docs/audit/<AAAA-MM-DD>-ambientes.md e mudar os gates isolated-staging e commercial-domain; Atualizar status/audit do critério 191 em src/lib/plan.json e regenerar docs/PLANO_200_ETAPAS.md/.csv com `node scripts/generate-plan.mjs` (1 PR só de plano).
- **Escopo — NÃO fazer:** Não ligar a indexação (D07); não expor a homologação aos buscadores.
- **Arquivos/objetos esperados:** painel do serviço (sem arquivo de código), `src/lib/plan.json`, `docs/PLANO_200_ETAPAS.md`.
- **Checklist de conclusão:**
  - [ ] Estado anterior registrado (consulta ou leitura do painel, com data)
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] npm run test:runtime-environment → passa com os casos por ambiente
  - [ ] curl -sI 'https://<homologação>/api/catalog?pageSize=1' → 200, `x-catalog-source: site-database`, `x-robots-tag: noindex`
  - [ ] node -e "const g=require('./docs/governance/release-governance.json').requiredGates.find(x=>x.id==='isolated-staging');console.log(g.state, g.evidence)" → `proven <caminho existente>`
  - [ ] Ajuste lido depois de aplicado, com data (segredo: só o nome)
  - [ ] Inventário atualizado: P-191, P-154 → resolvido (E189)
- **Evidência a anexar:** aprovação do dono e leitura antes e depois, sem valor de segredo · **Rollback:** voltar ao valor anterior registrado antes do ajuste · **Se travar:** regra 11.

### E190 — Verificação da onda 7: situação dos treze requisitos de lançamento

- **Rastreio:** P-189, P-194
- **Onda / ordem:** onda 7 · depois de E187–E189 · paralelizável com nenhuma
- **Objetivo de negócio:** o dono vê, requisito a requisito, o que falta para lançar.
- **Tipo:** verificação · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** os IDs e as evidências estão nas etapas desta onda.
- **Escopo — fazer:**
  1. Cada gate só muda para proven no PR do item que traz a evidência (ver dup).
  2. Listar os 13 gates de docs/governance/release-governance.json com estado, arquivo de evidência e, para os que seguem bloqueados, a decisão DP ou a etapa que os segura.
- **Escopo — NÃO fazer:** Não publicar a versão comercial; a decisão é do dono (D01).
- **Arquivos/objetos esperados:** `docs/governance/release-governance.json`.
- **Checklist de conclusão:**
  - [ ] `npm run check:governance` → passa
  - [ ] Tabela dos 13 gates registrada em EXECUCAO.md
  - [ ] Resultado registrado em `EXECUCAO.md` + decisão de fluxo (seguir / reabrir a etapa de origem)
- **Evidência a anexar:** saída das leituras, com data · **Rollback:** não se aplica (só leitura) · **Se travar:** regra 11.
