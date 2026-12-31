# Onda 3: Documentos que dizem o contrário do sistema — E059 a E070

Objetivo: README, contratos e auditorias voltam a descrever o que está no ar. Leia antes as [regras globais](../PLANO_200_ETAPAS.md#4-regras-globais-de-execução); as decisões DPnn estão em [DECISOES_PENDENTES.md](../DECISOES_PENDENTES.md).

### E059 — Arquitetura e integração aponta o contrato implementado

- **Rastreio:** OBS-ARQ-03
- **Onda / ordem:** onda 3 · depois de E001 · paralelizável com E061–E063
- **Objetivo de negócio:** o documento de arquitetura deixa de mostrar um formato de pedido que não existe.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-ARQ-03 (ARQUITETURA_E_INTEGRACAO.md): O documento de arquitetura ainda mostra o formato proposto (request_id, contact{}, variant_id, privacy_notice_version). Evidência: `src/lib/briefing.ts:238-266`.
- **Escopo — fazer:**
  1. PR só de docs (pode ir já): docs/ARQUITETURA_E_INTEGRACAO.md:54-72 passa a apontar o contrato implementado e a listar a diferença que resta.
- **Escopo — NÃO fazer:** Não inventar versão antes de a política existir; variant_id continua fora (D02).
- **Arquivos/objetos esperados:** `docs/ARQUITETURA_E_INTEGRACAO.md`.
- **Checklist de conclusão:**
  - [ ] `git diff --stat` da PR mostra só os arquivos desta etapa
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário: parte de OBS-ARQ-03 anotada (E059)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E060 — Auditoria comparativa: contagem do plano

- **Rastreio:** OBS-DOC-01
- **Onda / ordem:** onda 3 · depois de E001 · paralelizável com nenhuma
- **Objetivo de negócio:** a auditoria comparativa cita os números vigentes do plano.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-DOC-01 (AUDITORIA_COMPARATIVA_PROMO_BRINDES_V1.md): A linha 7 afirma: 'A revisão vigente registra 84 critérios comprovados, 68 parciais e 48 pendentes'. A revisão vigente de src/lib/plan.json (2026-09-23-decision-1) tem 116 (…). Evidência: `docs/AUDITORIA_COMPARATIVA_PROMO_BRINDES_V1.md:7`.
- **Escopo — fazer:**
  1. PR só de documentação trocando a frase da linha 7 pelo texto correto acima.
- **Escopo — NÃO fazer:** Não alterar o restante do retrato datado de 22/09.
- **Arquivos/objetos esperados:** ⚠️ confirmar na execução (prováveis: `docs/AUDITORIA_COMPARATIVA_PROMO_BRINDES_V1.md`, `src/lib/plan.json`).
- **Checklist de conclusão:**
  - [ ] rg -c 'A revisão vigente registra \*\*84' docs/AUDITORIA_COMPARATIVA_PROMO_BRINDES_V1.md → 0
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário atualizado: OBS-DOC-01 → resolvido (E060)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E061 — Governança editorial: separar aprovação editorial de direitos e de aprovação comercial

- **Rastreio:** OBS-EDIT-01, OBS-KPI-01
- **Onda / ordem:** onda 3 · depois de E001 · paralelizável com E059, E062, E063
- **Objetivo de negócio:** ninguém lê "8 fichas aprovadas" como "8 produtos liberados para lançamento".
- **Tipo:** docs · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** DP11
- **Contexto mínimo:** OBS-EDIT-01 (product-review.json): Corrigir a contradição sobre a aprovação das 8 fichas (aprovadas no registro, bloqueadas nos gates, pendentes no plano). OBS-KPI-01 (KPIS_FUNIL_E_HIPOTESES.md): Atualizar o baseline do KPI 'Saúde do catálogo' para o estado real.
- **Escopo — fazer:**
  1. (OBS-EDIT-01) PR de documentação: em docs/GOVERNANCA_EDITORIAL_E_CURADORIA.md:16 e :31 definir os dois níveis (aprovação editorial × direitos e comercial) e dizer qual dos dois o campo `status` registra.
  2. (OBS-EDIT-01) Mesma PR: docs/editorial/README.md:14 trocar 'é o gate de lançamento' por 'é o gate editorial; o lançamento depende também de content-rights e commercial-product-review'; :20 trocar 'preencheu as seis dimensões' por texto que exclui a dimensão 6 (direito de publicação).
  3. (OBS-KPI-01) PR de documentação: corrigir docs/KPIS_FUNIL_E_HIPOTESES.md:9 com o texto acima (mesma PR de OBS-EDIT-01).
- **Escopo — NÃO fazer:** Não mudar o status das fichas sem a decisão DP11; plan.json fica para a E068.
- **Arquivos/objetos esperados:** `docs/GOVERNANCA_EDITORIAL_E_CURADORIA.md`, `docs/editorial/README.md`, `docs/KPIS_FUNIL_E_HIPOTESES.md`.
- **Checklist de conclusão:**
  - [ ] `rg -c 'gate de lançamento' docs/editorial/README.md` → 0
  - [ ] `rg -c '0/8 aprovados editorialmente' docs/KPIS_FUNIL_E_HIPOTESES.md` → 0
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário atualizado: OBS-KPI-01 → resolvido (E061)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E062 — Auditoria de acessibilidade: regra do texto alternativo

- **Rastreio:** OBS-A11Y-01
- **Onda / ordem:** onda 3 · depois de E001 · paralelizável com E059, E061, E063
- **Objetivo de negócio:** a regra escrita coincide com o que as imagens usam.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-A11Y-01 (AUDITORIA_ACESSIBILIDADE_CONTEUDO.md): Desde a PR #7 as imagens de produto usam o nome editorial e o SKU, não o nome original. Texto correto para a linha 21: 'usa o nome editorial da peça e o SKU'. Evidência: `src/components/Storefront.tsx:1179`.
- **Escopo — fazer:**
  1. PR de documentação: corrigir docs/AUDITORIA_ACESSIBILIDADE_CONTEUDO.md:21 e a data de revisão do cabeçalho.
- **Escopo — NÃO fazer:** Não voltar o código para o nome original (ele carrega '100% reciclado' sem prova).
- **Arquivos/objetos esperados:** `docs/AUDITORIA_ACESSIBILIDADE_CONTEUDO.md`.
- **Checklist de conclusão:**
  - [ ] `rg -c 'nome original da peça' docs/AUDITORIA_ACESSIBILIDADE_CONTEUDO.md` → 0
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário atualizado: OBS-A11Y-01 → resolvido (E062)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E063 — Inventário de componentes: console e regra do /planejamento

- **Rastreio:** OBS-INV-01
- **Onda / ordem:** onda 3 · depois de E001 · paralelizável com E059, E061, E062
- **Objetivo de negócio:** o inventário lista a tela interna que hoje altera o catálogo.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-INV-01 (INVENTARIO_DE_COMPONENTES.md): O inventário (revisão 22/09) não lista `OperationsConsole`, a página /operacoes nem tests/console.spec.ts, criados em 26/11. Evidência: `src/components/OperationsConsole.tsx`.
- **Escopo — fazer:**
  1. PR de documentação: acrescentar a linha `OperationsConsole` (estados: sem sessão, token recusado, abas Situação/Catálogo/Leads/Limites, erro de leitura) e o template 'Operações' em docs/INVENTARIO_DE_COMPONENTES.md; corrigir a linha 29 e a data de revisão.
- **Escopo — NÃO fazer:** Não descrever token nem rota de sessão além do que docs/CONSOLE_DE_OPERACAO.md já publica.
- **Arquivos/objetos esperados:** `docs/INVENTARIO_DE_COMPONENTES.md`.
- **Checklist de conclusão:**
  - [ ] `rg -c 'OperationsConsole' docs/INVENTARIO_DE_COMPONENTES.md` → 1 ou mais
  - [ ] `rg -c 'habilitado para indexação' docs/INVENTARIO_DE_COMPONENTES.md` → 0
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário atualizado: OBS-INV-01 → resolvido (E063)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E064 — Arquitetura de informação: rotas e estados de recuperação

- **Rastreio:** OBS-AI-01
- **Onda / ordem:** onda 3 · depois de E001 · paralelizável com E065–E067
- **Objetivo de negócio:** o mapa do site inclui a rota interna e os estados já implementados.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-AI-01 (ARQUITETURA_INFORMACAO_E_FLUXOS.md): (a) O mapa não tem a rota interna /operacoes (26/11). (b) A linha 42 diz que produto retirado 'ainda requer adaptação'. Evidência: `src/app/operacoes/page.tsx:1-17`.
- **Escopo — fazer:**
  1. PR de documentação: corrigir docs/ARQUITETURA_INFORMACAO_E_FLUXOS.md nas linhas 8-15, 27 e 42 e atualizar a versão do cabeçalho; revisar o critério 051 em src/lib/plan.json se o texto do achado mudar.
- **Escopo — NÃO fazer:** Não documentar rotas de API do console além do que docs/CONSOLE_DE_OPERACAO.md já publica.
- **Arquivos/objetos esperados:** `docs/ARQUITETURA_INFORMACAO_E_FLUXOS.md`, `src/lib/plan.json`.
- **Checklist de conclusão:**
  - [ ] `rg -c '/operacoes' docs/ARQUITETURA_INFORMACAO_E_FLUXOS.md` → 1 ou mais
  - [ ] `rg -c 'Ainda requer adaptação' docs/ARQUITETURA_INFORMACAO_E_FLUXOS.md` → 0
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário atualizado: OBS-AI-01 → resolvido (E064)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E065 — Design system: estados já implementados

- **Rastreio:** P-40
- **Onda / ordem:** onda 3 · depois de E001 · paralelizável com E064, E066, E067
- **Objetivo de negócio:** o guia de marca deixa de tratar como futuro o que já está na tela.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** P-40 (critério 40 do plano de 23/09): Guia existe como versão conceitual; sem aprovação registrada. A tabela de estados (DESIGN_SYSTEM.md:66-79) ainda descreve como futuros estados que já existem (falha de imagem (…). Evidência: `docs/DESIGN_SYSTEM.md:3`.
- **Escopo — fazer:**
  1. PR de documentação: atualizar docs/DESIGN_SYSTEM.md:66-79 para os estados já implementados (conferir em docs/INVENTARIO_DE_COMPONENTES.md) e trocar 'Versão conceitual' por versão datada.
- **Escopo — NÃO fazer:** Não registrar aprovação aqui (fica para a E151).
- **Arquivos/objetos esperados:** `docs/DESIGN_SYSTEM.md`, `docs/INVENTARIO_DE_COMPONENTES.md`.
- **Checklist de conclusão:**
  - [ ] `rg -c "Versão conceitual" docs/DESIGN_SYSTEM.md` → 0
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário: parte de P-40 anotada (E065)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E066 — Licenças das fontes servidas pelo site

- **Rastreio:** OBS-DS-01
- **Onda / ordem:** onda 3 · depois de E001 · paralelizável com E064, E065, E067
- **Objetivo de negócio:** o repositório guarda a licença do que distribui.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-DS-01 (DESIGN_SYSTEM.md): As duas famílias são servidas localmente a partir de pacotes de terceiros e o repositório não tem nenhum arquivo de licença ou aviso de terceiros. Evidência: `src/app/layout.tsx:3-8`.
- **Escopo — fazer:**
  1. PR de documentação: criar THIRD_PARTY_NOTICES.md na raiz copiando o texto de licença que vem dentro de node_modules/@fontsource/cormorant-garamond e node_modules/@fontsource/manrope, com nome da família, versão e origem.
- **Escopo — NÃO fazer:** Não trocar as fontes. Não redigir licença própria: copiar a do pacote.
- **Arquivos/objetos esperados:** `THIRD_PARTY_NOTICES.md` (novo).
- **Checklist de conclusão:**
  - [ ] `test -f THIRD_PARTY_NOTICES.md && rg -c 'Cormorant Garamond/Manrope' THIRD_PARTY_NOTICES.md` → 2 ou mais
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário atualizado: OBS-DS-01 → resolvido (E066)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E067 — Observabilidade: dizer o que está ligado e o que é só local

- **Rastreio:** OBS-OBSERV-01, OBS-OBSERV-03
- **Onda / ordem:** onda 3 · depois de E013 · paralelizável com E064–E066
- **Objetivo de negócio:** o documento de alertas deixa de sugerir que algo avisa quando nada avisa.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-OBSERV-01 (OBSERVABILIDADE_E_ALERTAS.md): Ligar os alertas definidos a um provedor e a um canal de plantão. OBS-OBSERV-03 (OBSERVABILIDADE_E_ALERTAS.md): Evento de descoberta do navegador ligado a algum coletor (ou declarado só local).
- **Escopo — fazer:**
  1. (OBS-OBSERV-01) PR só de docs: coluna `ligado em` por alerta em docs/OBSERVABILIDADE_E_ALERTAS.md e correção da contagem no critério 170 do plano (9 alertas).
  2. (OBS-OBSERV-03) PR só de docs: docs/OBSERVABILIDADE_E_ALERTAS.md:9 passa a dizer que o evento é emitido no navegador e não é coletado enquanto D06 valer.
- **Escopo — NÃO fazer:** Registros sem nome, e-mail, telefone, IP ou conteúdo do pedido; nenhum SDK de terceiros no navegador; nada de custo novo sem o sim do dono.
- **Arquivos/objetos esperados:** `docs/OBSERVABILIDADE_E_ALERTAS.md`.
- **Checklist de conclusão:**
  - [ ] rg -c 'não é coletado' docs/OBSERVABILIDADE_E_ALERTAS.md → ≥1
  - [ ] rg -c 'promo:catalog-filter' tests/storefront.spec.ts → ≥1
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário atualizado: OBS-OBSERV-03 → resolvido (E067)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E068 — Nova revisão do plano antigo de 200 critérios contra a main

- **Rastreio:** OBS-REV-02, P-189, OBS-EDIT-01
- **Onda / ordem:** onda 3 · depois de E007, E061 · paralelizável com E069
- **Objetivo de negócio:** o plano que o site mostra como "auditado" volta a refletir o sistema.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-REV-02 (REVISAO_EXAUSTIVA_PLANO.md): Revisar o plano de 200 etapas contra a main atual (última revisão em 23/09, antes das PRs #3 a #19 e #33). P-189 (critério 189 do plano de 23/09): Consolidar as evidências de lançamento: um estado comprovado por gate. OBS-EDIT-01 (product-review.json): Corrigir a contradição sobre a aprovação das 8 fichas (aprovadas no registro, bloqueadas nos gates, pendentes no plano).
- **Escopo — fazer:**
  1. (OBS-REV-02) PR de documentação: nova revisão em src/lib/plan.json (`review.id`, `reviewedCommit` = commit da main, achados e evidências das etapas alteradas, sem mudar os 200 objetivos), `node scripts/generate-plan.mjs` e `npm run check:plan`.
  2. (OBS-REV-02) Mesma PR: atualizar em docs/REVISAO_EXAUSTIVA_PLANO.md o cabeçalho, 'Resultado por fase' e as linhas 'Produto' e 'Operação', e acrescentar a seção das regressões de dezembro.
  3. (P-189) PR só de plano: nova revisão em src/lib/plan.json (review.id com a data, reviewedCommit da main) corrigindo finding/evidence dos critérios 123, 139, 143, 170, 185 e 187 e os que os outros pacotes apontarem; `node scripts/generate-plan.mjs`.
  4. (OBS-EDIT-01) Mesma PR: atualizar os achados dos critérios 043, 044, 049, 095 e 187 em src/lib/plan.json, a linha APV1-02 de docs/BACKLOG_APROVEITAMENTO_V1.csv e rodar `node scripts/generate-plan.mjs` e `npm run check:plan`.
- **Escopo — NÃO fazer:** Não marcar como done etapa que depende de evidência externa. Não reescrever os objetivos das etapas.
- **Arquivos/objetos esperados:** `src/lib/plan.json`, `scripts/generate-plan.mjs`, `docs/REVISAO_EXAUSTIVA_PLANO.md`, `docs/BACKLOG_APROVEITAMENTO_V1.csv`.
- **Checklist de conclusão:**
  - [ ] `node -e "const r=require('./src/lib/plan.json').review;process.exit(r.reviewedCommit.startsWith('e4c1031')?1:0)"` → exit 0
  - [ ] `rg -c 'com uma foto, descrição, SKU e mínimo cadastrado' docs/REVISAO_EXAUSTIVA_PLANO.md` → 0
  - [ ] npm run check:plan → passa
  - [ ] `rg -c 'gate de lançamento' docs/editorial/README.md` → 0
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário atualizado: OBS-EDIT-01, OBS-REV-02, P-189 → resolvido (E068)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E069 — Preparar a ata da revisão trimestral de janeiro de 2027

- **Rastreio:** OBS-DECIS-01, P-199
- **Onda / ordem:** onda 3 · depois de E007 · paralelizável com E068
- **Objetivo de negócio:** o dono recebe a pauta pronta do primeiro ciclo de revisão.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** DP16
- **Contexto mínimo:** OBS-DECIS-01 (DECISOES_PRODUTO_OPERACAO_2026-09-23.md): O ciclo de outubro/2026 não tem ata (nenhum commit entre 23/09 e 25/11) e o de janeiro/2027 vence na semana de 04 a 08/01. Relacionados: P-199.
- **Escopo — fazer:**
  1. PR de documentação: criar docs/revisoes/2027-01.md já preenchido com o que se mede sem banco (estado do CI, da réplica, PRs abertas, gates, KPI 'Saúde do catálogo') e campos vazios para decisão.
- **Escopo — NÃO fazer:** Não registrar métrica comercial ou de audiência que não foi medida (analytics desligado).
- **Arquivos/objetos esperados:** `docs/revisoes/2027-01.md` (novo).
- **Checklist de conclusão:**
  - [ ] `ls docs/revisoes/2027-01.md` → existe com estado da verificação, da réplica, PRs abertas e os 13 gates
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário: parte de OBS-DECIS-01, P-199 anotada (E069)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E070 — Verificação da onda 3: documentos conferem com o sistema

- **Rastreio:** OBS-REV-02, OBS-README-02
- **Onda / ordem:** onda 3 · depois de E047, E068 · paralelizável com nenhuma
- **Objetivo de negócio:** os documentos deixam de contradizer o que está no ar.
- **Tipo:** verificação · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** os IDs e as evidências estão nas etapas desta onda.
- **Escopo — fazer:**
  1. Rodar os comandos de conferência das etapas E047 a E069 de uma vez e registrar a saída.
- **Escopo — NÃO fazer:** Não corrigir o que reprovar: reabrir a etapa de origem.
- **Arquivos/objetos esperados:** `docs/plano-execucao-2026-12-25/EXECUCAO.md`.
- **Checklist de conclusão:**
  - [ ] `npm run check:plan` → passa
  - [ ] `npm run check:governance` → passa
  - [ ] `rg -c "Não há atualização automática" README.md` → 0
  - [ ] Resultado registrado em `EXECUCAO.md` + decisão de fluxo (seguir / reabrir a etapa de origem)
- **Evidência a anexar:** saída das leituras, com data · **Rollback:** não se aplica (só leitura) · **Se travar:** regra 11.
