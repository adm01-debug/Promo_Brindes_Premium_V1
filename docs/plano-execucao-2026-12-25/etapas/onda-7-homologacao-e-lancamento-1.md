# Onda 7: Homologação, pilotos e requisitos de lançamento — E177 a E183

Objetivo: Ambiente de teste, pilotos e os treze requisitos de lançamento com prova. Leia antes as [regras globais](../PLANO_200_ETAPAS.md#4-regras-globais-de-execução); as decisões DPnn estão em [DECISOES_PENDENTES.md](../DECISOES_PENDENTES.md).

Dependências (a seta aponta para a etapa que espera):

```mermaid
graph LR
  E006 --> E177
  E177 --> E178
  E178 --> E179 & E180 & E181 & E182 & E184 & E189
  E103 --> E179
  E114 --> E180
  E180 --> E183 & E185 & E187
  E175 --> E183
  E159 --> E184
  E183 --> E186 & E187
  E184 --> E187
  E134 --> E188
  E136 --> E188
  E078 --> E189
  E187 --> E190
  E188 --> E190
  E189 --> E190
```

### E177 — Código aceita um banco de homologação fora de produção

- **Rastreio:** P-191
- **Onda / ordem:** onda 7 · depois de E006 · paralelizável com E188
- **Objetivo de negócio:** passa a ser possível testar com dados de mentira sem tocar o banco real.
- **Tipo:** código-servidor · **Risco:** R3 · **Esforço:** M · **Aprovação humana:** sim
- **Decisão pendente:** DP03
- **Contexto mínimo:** P-191 (critério 191 do plano de 23/09): (a) Não existe homologação com banco próprio; o código só aceita um projeto de banco (o de produção), então a prévia usa o mesmo banco. (b) Domínio comercial não definido. Evidência: `src/lib/site-database.ts:12-13`.
- **Escopo — fazer:**
  1. PR: src/lib/site-database.ts:12-13 passa a aceitar o projeto de homologação só fora de production (lista fechada por ambiente), com casos em scripts/tests/runtime-environment.test.mjs.
- **Escopo — NÃO fazer:** Homologação nunca usa o banco de produção nem a origem; sem indexar; não remover a proteção de acesso da prévia sem decisão; nada de custo novo sem o sim do dono.
- **Arquivos/objetos esperados:** `src/lib/site-database.ts`, `scripts/tests/runtime-environment.test.mjs`.
- **Checklist de conclusão:**
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] npm run test:runtime-environment → passa com os casos por ambiente
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário: parte de P-191 anotada (E177)
- **Evidência a anexar:** PR, deploy e resposta real da rota · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E178 — Criar a homologação com banco próprio

- **Rastreio:** P-191, APV1-31
- **Onda / ordem:** onda 7 · depois de E177 · paralelizável com nenhuma
- **Objetivo de negócio:** existe um ambiente seguro para os pilotos.
- **Tipo:** config-painel · **Risco:** R3 · **Esforço:** M · **Aprovação humana:** sim
- **Decisão pendente:** DP03
- **Contexto mínimo:** P-191 (critério 191 do plano de 23/09): Ambientes separados (prévia, homologação, produção) e domínio comercial. APV1-31 (backlog de aproveitamento, 28/11): Staging e piloto comercial (selecionar, enviar, receber, atribuir, responder e reconciliar).
- **Escopo — fazer:**
  1. (P-191) Com o sim do dono: criar o projeto de homologação, aplicar as 16 migrations, semear 8 peças sintéticas e configurar as variáveis do ambiente Preview/homologação na Vercel (sem credencial da origem e sem a chave de produção).
  2. (APV1-31) Preparação de staging: projeto de banco e deploy separados, com custo aprovado pelo dono, registrados em docs/audit/.
- **Escopo — NÃO fazer:** Não usar a chave de produção nem a credencial da origem na homologação; custo só com o sim do dono.
- **Arquivos/objetos esperados:** painel do serviço (sem arquivo de código).
- **Checklist de conclusão:**
  - [ ] Estado anterior registrado (consulta ou leitura do painel, com data)
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] Ajuste lido depois de aplicado, com data (segredo: só o nome)
  - [ ] Inventário: parte de P-191, APV1-31 anotada (E178)
- **Evidência a anexar:** aprovação do dono e leitura antes e depois, sem valor de segredo · **Rollback:** voltar ao valor anterior registrado antes do ajuste · **Se travar:** regra 11.

### E179 — Rodar o contrato do catálogo contra a homologação

- **Rastreio:** P-130
- **Onda / ordem:** onda 7 · depois de E103, E178 · paralelizável com E180, E182, E183
- **Objetivo de negócio:** o contrato público é provado em ambiente igual ao de produção.
- **Tipo:** workflow-CI · **Risco:** R3 · **Esforço:** P · **Aprovação humana:** sim
- **Decisão pendente:** DP03
- **Contexto mínimo:** P-130 (critério 130 do plano de 23/09): O contrato só é exercitado contra o build local do CI (e o CI está vermelho desde 03/12, ver P-183). Não há homologação onde repetir; variantes e preço seguem fora por D02/D03. Evidência: `tests/public-api.spec.ts`.
- **Escopo — fazer:**
  1. PR: workflow manual (workflow_dispatch) em .github/workflows/ que roda `npm run test:e2e -- tests/public-api.spec.ts` contra a homologação, sem segredo de produção.
  2. Coleta: registrar o run em docs/audit/<AAAA-MM-DD>-staging-contract.md (URL da homologação, ID do run, 36 execuções).
- **Escopo — NÃO fazer:** Não apontar a suíte para produção nem para a origem; não incluir preço ou variantes no DTO.
- **Arquivos/objetos esperados:** `tests/public-api.spec.ts`, `docs/audit/<data>-staging-contract.md` (novo).
- **Checklist de conclusão:**
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] rg -c "PLAYWRIGHT_BASE_URL" playwright.config.ts → ≥1
  - [ ] run do workflow novo com conclusão success e 36 execuções (12 × 3 motores)
  - [ ] ls docs/audit/*-staging-contract.md → 1 arquivo com URL e ID do run
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Run na `main` com o teste ou passo novo executado (link)
  - [ ] Inventário atualizado: P-130 → resolvido (E179)
- **Evidência a anexar:** link da PR e do run com o passo novo · **Rollback:** reverter a PR do workflow · **Se travar:** regra 11.

### E180 — Executar a matriz de integração com o receptor em homologação

- **Rastreio:** P-184, P-117, P-118, APV1-15
- **Onda / ordem:** onda 7 · depois de E114, E178 · paralelizável com E179, E182, E184
- **Objetivo de negócio:** sucesso, erro e repetição são provados com o sistema do comercial.
- **Tipo:** coleta-evidência · **Risco:** R2 · **Esforço:** G · **Aprovação humana:** não
- **Decisão pendente:** DP01, DP03
- **Contexto mínimo:** P-184 (critério 184 do plano de 23/09): Testar a integração com o CRM em homologação (sucesso, erro, idempotência, rastreabilidade). P-117 (critério 117 do plano de 23/09): Envio real do briefing no backend com idempotência e proteção contra abuso. P-118 (critério 118 do plano de 23/09): Resposta confiável: protocolo só após confirmação persistida, com retry e conciliação. Relacionados: APV1-15.
- **Escopo — fazer:**
  1. (P-184) Coleta: executar na homologação cada linha da matriz (sucesso; timeout antes e depois do aceite; resposta inválida; 4xx/5xx; duplo clique; duas instâncias; produto retirado; hash divergente) com dados sintéticos e registrar protocolo e resultado em docs/audit/<AAAA-MM-DD>-integracao-staging.md.
  2. (P-117) Verificação em homologação: executar a matriz de docs/OPERACAO_COMERCIAL_E_SLA.md (duplo clique, retry, resposta perdida, 409) com dados sintéticos e registrar em docs/audit.
  3. (P-118) Verificação em homologação: cenários 'aceite seguido de falha local' e 'resposta perdida' contra o receptor real, registrados em docs/audit.
  4. (APV1-15) Teste em staging isolado com dados sintéticos: 1 envio → 1 oportunidade com o mesmo protocolo; reenvio com a mesma chave → nenhuma duplicata; registrar o resultado em docs/audit/.
- **Escopo — NÃO fazer:** Só dados sintéticos; nunca com a entrega ligada em produção; receptor nunca é a origem.
- **Arquivos/objetos esperados:** `docs/OPERACAO_COMERCIAL_E_SLA.md`, `docs/audit/<data>-integracao-staging.md` (novo).
- **Checklist de conclusão:**
  - [ ] ls docs/audit/*-integracao-staging.md → 1 arquivo com as 7 linhas da matriz e 0 oportunidade duplicada
  - [ ] node --test scripts/tests/ (arquivo do receptor simulado) → passa
  - [ ] Registro arquivado no caminho indicado, sem dado pessoal, e PR mergeada
  - [ ] Inventário atualizado: P-184 → resolvido (E180)
- **Evidência a anexar:** arquivo de registro sem dado pessoal e link da PR · **Rollback:** reverter a PR do registro · **Se travar:** regra 11.

### E181 — Provar o limite de envios no ambiente publicado

- **Rastreio:** P-144
- **Onda / ordem:** onda 7 · depois de E178 · paralelizável com nenhuma
- **Objetivo de negócio:** o limite contra abuso funciona atrás do proxy real.
- **Tipo:** verificação · **Risco:** R0 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** DP03
- **Contexto mínimo:** P-144 (critério 144 do plano de 23/09): detalhe só no item da fonte; reconfirmar antes de mexer.
- **Escopo — fazer:**
  1. Só leitura: `select jobname, schedule, active from cron.job where jobname='promo-premium-prune-rate-limits';` → 1 linha, `*/5 * * * *`, active = true; `select last_status, last_finished_at from public.premium_maintenance_state where job_name='prune_premium_briefing_rate_limits';` → `success` e horário há menos de 15 minutos.
  2. Repetir o envio alternando duas regiões/instâncias e conferir 1 linha em premium_briefing_rate_limits para a identidade.
  3. Coleta: exportar a regra de firewall e registrar os três resultados em docs/audit/<AAAA-MM-DD>-rate-limit-staging.md.
  4. Na homologação, com entrega ligada para o receptor de teste, repetir envios variando o cabeçalho de IP informado pelo cliente e conferir que o limite continua valendo (detalhe do método em docs/audit/2026-09-22-rate-limit.md; reconfirmar antes de mexer).
- **Escopo — NÃO fazer:** Não testar com a entrega ligada em produção; não afrouxar o limite.
- **Arquivos/objetos esperados:** `docs/audit/2026-09-22-rate-limit.md`, `docs/audit/<data>-rate-limit-staging.md` (novo).
- **Checklist de conclusão:**
  - [ ] `ls docs/audit/*-rate-limit-staging.md` → 1 arquivo com os três resultados
  - [ ] Resultado registrado em `EXECUCAO.md` + decisão de fluxo (seguir / reabrir a etapa de origem)
  - [ ] Inventário atualizado: P-144 → resolvido (E181)
- **Evidência a anexar:** saída das leituras, com data · **Rollback:** não se aplica (só leitura) · **Se travar:** regra 11.

### E182 — Teste de carga na homologação

- **Rastreio:** P-169
- **Onda / ordem:** onda 7 · depois de E178 · paralelizável com E179, E180, E183
- **Objetivo de negócio:** sabe-se quanto tráfego o site aguenta antes do lançamento.
- **Tipo:** coleta-evidência · **Risco:** R2 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** DP03
- **Contexto mínimo:** P-169 (critério 169 do plano de 23/09): O orçamento está decidido (20 req/s por 15 min e pico de 40 req/s por 60 s) e nunca foi executado; não há homologação nem roteiro de carga versionado. Evidência: `docs/governance/release-governance.json`.
- **Escopo — fazer:**
  1. PR: roteiro de carga versionado em scripts/ (só GET /api/catalog e POST de briefing sintético com entrega desligada), com os dois perfis do orçamento.
  2. Coleta: executar contra a homologação e registrar p50/p95, taxa de 5xx/429 e uso do banco em docs/audit/<AAAA-MM-DD>-carga-staging.md.
- **Escopo — NÃO fazer:** Nunca contra produção nem contra a origem; só dado sintético.
- **Arquivos/objetos esperados:** `docs/audit/<data>-carga-staging.md` (novo).
- **Checklist de conclusão:**
  - [ ] ls docs/audit/*-carga-staging.md → 1 arquivo com os dois perfis, p95 e taxa de erro
  - [ ] rg -c "20 req/s/40 req/s" docs/audit/*-carga-staging.md → ≥2
  - [ ] Registro arquivado no caminho indicado, sem dado pessoal, e PR mergeada
  - [ ] Inventário atualizado: P-169 → resolvido (E182)
- **Evidência a anexar:** arquivo de registro sem dado pessoal e link da PR · **Rollback:** reverter a PR do registro · **Se travar:** regra 11.

### E183 — Piloto com vendedores até a proposta

- **Rastreio:** P-140, P-120, APV1-31
- **Onda / ordem:** onda 7 · depois de E175, E180 · paralelizável com E179, E182, E184
- **Objetivo de negócio:** o vendedor atende um pedido do site sem redigitar.
- **Tipo:** coleta-evidência · **Risco:** R0 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** DP17
- **Contexto mínimo:** P-140 (critério 140 do plano de 23/09): Piloto de solicitações com vendedores até proposta revisada. P-120 (critério 120 do plano de 23/09): Acompanhar um briefing do navegador até o atendimento, sem redigitação pelo comercial. APV1-31 (backlog de aproveitamento, 28/11): Staging e piloto comercial (selecionar, enviar, receber, atribuir, responder e reconciliar).
- **Escopo — fazer:**
  1. (P-140) PR só de docs: roteiro do piloto em docs/audit/<AAAA-MM-DD>-piloto-vendedores.md (tarefas, critério de redigitação crítica, formulário de resultado).
  2. (P-140) Coleta com pessoas nomeadas: executar as solicitações sintéticas e registrar, por protocolo, se o vendedor localizou SKU, quantidade, ocasião, datas e contato sem redigitar (docs/OPERACAO_COMERCIAL_E_SLA.md:84).
  3. (P-120) PR de documentação: docs/pesquisa/piloto-vendedor.md com roteiro (1 briefing sintético com 2 peças) e tabela de campos redigitados.
  4. (P-120) Coleta com o dono: 1 vendedor executa e devolve o resultado.
  5. (APV1-31) Execução do roteiro sintético (selecionar, enviar, receber, atribuir, responder, reconciliar) e registro em docs/audit/ com protocolos.
- **Escopo — NÃO fazer:** Só dados sintéticos; nada de piloto em produção com a entrega ligada.
- **Arquivos/objetos esperados:** `docs/OPERACAO_COMERCIAL_E_SLA.md`, `docs/pesquisa/piloto-vendedor.md` (novo), `docs/audit/<data>-piloto-vendedores.md` (novo).
- **Checklist de conclusão:**
  - [ ] ls docs/audit/*-piloto-vendedores.md → 1 arquivo com ≥10 protocolos e o campo redigitação crítica = não
  - [ ] `rg -c 'redigitad' docs/pesquisa/piloto-vendedor.md` → 1 ou mais
  - [ ] `npm run check:governance` → OK
  - [ ] npm run check:governance → passa com os 4 gates comprovados e evidence apontando para arquivos existentes
  - [ ] Registro arquivado no caminho indicado, sem dado pessoal, e PR mergeada
  - [ ] Inventário atualizado: APV1-31, P-120 → resolvido (E183)
- **Evidência a anexar:** arquivo de registro sem dado pessoal e link da PR · **Rollback:** reverter a PR do registro · **Se travar:** regra 11.
