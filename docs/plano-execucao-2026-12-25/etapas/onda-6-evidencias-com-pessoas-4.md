# Onda 6: Evidências com pessoas — E168 a E176

Objetivo: Pesquisa, direitos de imagem e aprovações que só pessoas podem dar ficam registradas. Leia antes as [regras globais](../PLANO_200_ETAPAS.md#4-regras-globais-de-execução); as decisões DPnn estão em [DECISOES_PENDENTES.md](../DECISOES_PENDENTES.md).

### E168 — Galeria de fotos: aplicar no banco, componente e testes

- **Rastreio:** APV1-07, P-93
- **Onda / ordem:** onda 6 · depois de E167 · paralelizável com nenhuma
- **Objetivo de negócio:** o comprador vê acabamento, escala e embalagem da peça.
- **Tipo:** migration-aplicação · **Risco:** R3 · **Esforço:** G · **Aprovação humana:** sim
- **Decisão pendente:** DP12
- **Contexto mínimo:** APV1-07 (backlog de aproveitamento, 28/11): A ficha mostra uma única imagem e o contrato tem só o campo `image`. Não há fotos adicionais com direito de uso; sem elas não existe o que mostrar. Evidência: `src/lib/catalog.ts:23`. Relacionados: P-93.
- **Escopo — fazer:**
  1. Aplicar a migration no banco premium após o sim do dono.
  2. PR de código: galeria em src/app/produtos/[slug]/page.tsx com <ul>/<li> contendo os botões, estado selecionado, teclado e fallback de mídia; orçamento de imagem em scripts/check-performance-budget.mjs.
  3. PR de teste: fixture com 2 imagens e Axe na ficha completa em tests/storefront.spec.ts.
- **Escopo — NÃO fazer:** Não reaproveitar fotos do V1 sem licença; não portar o componente de galeria do V1 (role=list com botões soltos).
- **Arquivos/objetos esperados:** banco da vitrine (objetos da migration preparada), `src/app/produtos/[slug]/page.tsx`, `scripts/check-performance-budget.mjs`.
- **Checklist de conclusão:**
  - [ ] Estado anterior registrado (consulta ou leitura do painel, com data)
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] npx playwright test tests/storefront.spec.ts -g 'axe: página permanente de produto' → 0 violações com produto de 2 imagens
  - [ ] npm run check:performance-budget → passa
  - [ ] supabase test db --local → has_column gallery passa
  - [ ] Migration aplicada pelo fluxo oficial e conferida por consulta no banco
  - [ ] Contratos de banco verdes depois da aplicação
  - [ ] Inventário atualizado: APV1-07, P-93 → resolvido (E168)
- **Evidência a anexar:** aprovação do dono, consulta antes e depois, id da migration · **Rollback:** aplicar a instrução de volta da PR de preparo (reverter a PR não desfaz o banco) · **Se travar:** regra 11.

### E169 — Guia piloto de técnica e planejamento escrito com o comercial

- **Rastreio:** P-157, OBS-CATALOGOS-03
- **Onda / ordem:** onda 6 · depois de E147 · paralelizável com E167, E170, E172
- **Objetivo de negócio:** as dúvidas mais comuns ganham resposta escrita por quem vende.
- **Tipo:** coleta-evidência · **Risco:** R1 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** DP36
- **Contexto mínimo:** P-157 (critério 157 do plano de 23/09): Existem as 6 páginas por ocasião. Faltam os guias de técnica (personalização/gravação) e de planejamento (prazo, quantidade), que dependem de dúvidas reais e aprovação do (…). Evidência: `src/lib/catalog-library.ts:36-140`. Relacionados: OBS-CATALOGOS-03.
- **Escopo — fazer:**
  1. Coleta com pessoa nomeada (comercial): 10 dúvidas reais por tema em docs/audit/<AAAA-MM-DD>-duvidas-comercial.md.
  2. PR: rota `/guias/[slug]` com conteúdo versionado no padrão de src/lib/catalog-library.ts, título/descrição/canonical próprios e links só para peças publicadas.
  3. PR (mesmo ou seguinte): casos em tests/catalogs.spec.ts (H1 único, axe, reflow 320 px) e linha nova em docs/POLITICA_DE_URLS_E_CANONICAL.md.
  4. Coleta: aprovação nominal do texto registrada no mesmo arquivo de dúvidas.
- **Escopo — NÃO fazer:** Sem páginas em massa por palavra-chave (D07); sem prometer prazo, preço ou estoque.
- **Arquivos/objetos esperados:** `src/lib/catalog-library.ts`, `tests/catalogs.spec.ts`, `docs/POLITICA_DE_URLS_E_CANONICAL.md`, `docs/audit/<data>-duvidas-comercial.md` (novo).
- **Checklist de conclusão:**
  - [ ] npm run test:e2e -- tests/catalogs.spec.ts → passa com os casos dos guias
  - [ ] ls docs/audit/*-duvidas-comercial.md → 1 arquivo com as dúvidas e a aprovação
  - [ ] rg -c "/guias" docs/POLITICA_DE_URLS_E_CANONICAL.md → ≥1
  - [ ] Registro arquivado no caminho indicado, sem dado pessoal, e PR mergeada
  - [ ] Inventário atualizado: P-157, OBS-CATALOGOS-03 → resolvido (E169)
- **Evidência a anexar:** arquivo de registro sem dado pessoal e link da PR · **Rollback:** reverter a PR do registro · **Se travar:** regra 11.

### E170 — Pedir a correção das descrições cortadas no cadastro de origem

- **Rastreio:** OBS-EDIT-03
- **Onda / ordem:** onda 6 · depois de E004 · paralelizável com E169, E172, E173
- **Objetivo de negócio:** o cadastro de produtos deixa de guardar texto cortado.
- **Tipo:** coleta-evidência · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-EDIT-03 (README.md): A vitrine já usa o texto completo; o cadastro de origem continua com `short_description` cortado. A correção é no Promo Gifts V4, fora deste repositório. Evidência: `docs/editorial/README.md:12`.
- **Escopo — fazer:**
  1. Só leitura: `select sku, short_description from v_products_public where sku in ('08255','MA-02801')` e conferir se termina cortado.
  2. Coleta com o dono: pedir a correção a quem mantém o cadastro no Promo Gifts V4.
  3. PR de documentação: registrar a data da correção em docs/editorial/README.md.
- **Escopo — NÃO fazer:** Este projeto não escreve no banco doufsxqlfjyuvxuezpln (AGENTS.md).
- **Arquivos/objetos esperados:** `docs/editorial/README.md`.
- **Checklist de conclusão:**
  - [ ] origem (só leitura): `select right(short_description,1) from v_products_public where sku='08255'` → '.'
  - [ ] `rg -c 'truncado continua' docs/editorial/README.md` → 0
  - [ ] Registro arquivado no caminho indicado, sem dado pessoal, e PR mergeada
  - [ ] Inventário atualizado: OBS-EDIT-03 → resolvido (E170)
- **Evidência a anexar:** arquivo de registro sem dado pessoal e link da PR · **Rollback:** reverter a PR do registro · **Se travar:** regra 11.

### E171 — Conferir se as fotos publicadas são as do cadastro

- **Rastreio:** OBS-AUDINT-02
- **Onda / ordem:** onda 6 · depois de E004 · paralelizável com nenhuma
- **Objetivo de negócio:** sabe-se se as fotos da vitrine correspondem às oficiais de cada peça.
- **Tipo:** verificação · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-AUDINT-02 (AUDITORIA_PROJETO_INTERNO.md): O fallback existe, mas a causa do 403 nunca foi investigada e as 8 imagens publicadas vieram das URLs alternativas, sem comparação com a primária. Evidência: `docs/audit/media-check.json`.
- **Escopo — fazer:**
  1. Só leitura: de uma rede autorizada, requisitar as 8 URLs primárias do cadastro (campo de imagem da view pública) e registrar status HTTP e tamanho em docs/audit/media-check-AAAA-MM-DD.json, sem salvar as imagens.
  2. Se responderem 200: comparar visualmente com public/images e registrar 'confere/não confere' por SKU em docs/editorial/product-review.json.
  3. Se continuarem 403: registrar a causa informada por quem mantém o cadastro.
- **Escopo — NÃO fazer:** Não corrigir nada nesta etapa; só ler e registrar.
- **Arquivos/objetos esperados:** `docs/editorial/product-review.json`, `docs/audit/media-check-AAAA-MM-DD.json` (novo).
- **Checklist de conclusão:**
  - [ ] docs/audit/media-check.json atualizado com status HTTP por SKU e data
  - [ ] Resultado registrado em `EXECUCAO.md` + decisão de fluxo (seguir / reabrir a etapa de origem)
  - [ ] Inventário atualizado: OBS-AUDINT-02 → resolvido (E171)
- **Evidência a anexar:** saída das leituras, com data · **Rollback:** não se aplica (só leitura) · **Se travar:** regra 11.

### E172 — Inventário da view de origem e das permissões da chave de leitura

- **Rastreio:** P-123, P-124, OBS-ORIGEM-02
- **Onda / ordem:** onda 6 · depois de E004 · paralelizável com E169, E170, E173
- **Objetivo de negócio:** fica provado, pelo sistema de origem, que a vitrine só consegue ler.
- **Tipo:** coleta-evidência · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** P-123 (critério 123 do plano de 23/09): Inventário datado de grants, views, políticas e funções dos bancos (premium e origem comercial). P-124 (critério 124 do plano de 23/09): Comparar a definição real das views da origem com o contrato que a vitrine consome. OBS-ORIGEM-02 (CATALOGO_ORIGEM_SOMENTE_LEITURA.md): detalhe só no item da fonte; reconfirmar antes de mexer.
- **Escopo — fazer:**
  1. (P-123) Coleta com pessoa nomeada: o responsável pelo Promo_Gifts_V4 exporta, só leitura, `select pg_get_viewdef('public.v_products_public'::regclass, true);` e `select grantee, privilege_type from information_schema.role_table_grants where table_schema='public' and table_name='v_products_public';` → registrar em docs/audit/<AAAA-MM-DD>-origem-view-inventario.md com data, autor e project ref.
  2. (P-124) Coleta com pessoa nomeada (responsável Promo_Gifts_V4): definição e opções de segurança da view, no mesmo arquivo de P-123 (docs/audit/<data>-origem-view-inventario.md).
  3. (P-124) PR só de docs: tabela coluna a coluna (contrato × definição real) em docs/CATALOGO_ORIGEM_SOMENTE_LEITURA.md e, em docs/ARQUITETURA_E_INTEGRACAO.md:48, a decisão sobre v_site_products_public.
  4. (OBS-ORIGEM-02) Verificação só leitura feita pelo responsável do Promo Gifts V4, no projeto de origem: listar o que a role pública pode fazer em v_products_public e nas tabelas por trás (esperado: só SELECT na view).
  5. (OBS-ORIGEM-02) PR só de docs neste repo: registrar em docs/CATALOGO_ORIGEM_SOMENTE_LEITURA.md (seção Evidências) data, quem conferiu e resultado, sem copiar policies.
- **Escopo — NÃO fazer:** Este projeto não altera nem testa permissão na origem; não copiar regras de acesso para o repositório.
- **Arquivos/objetos esperados:** `docs/CATALOGO_ORIGEM_SOMENTE_LEITURA.md`, `docs/ARQUITETURA_E_INTEGRACAO.md`, `docs/audit/<data>-origem-view-inventario.md` (novo).
- **Checklist de conclusão:**
  - [ ] `ls docs/audit/*-origem-view-inventario.md` → 1 arquivo com data, autor (papel) e a definição da view
  - [ ] `rg -c 'Permissões da origem conferidas em' docs/CATALOGO_ORIGEM_SOMENTE_LEITURA.md` → 1
  - [ ] `rg -n "v_site_products_public" docs/ARQUITETURA_E_INTEGRACAO.md` → linha com "fora de uso" ou "inspecionada em <data>"
  - [ ] Registro arquivado no caminho indicado, sem dado pessoal, e PR mergeada
  - [ ] Inventário atualizado: P-123, P-124, OBS-ORIGEM-02 → resolvido (E172)
- **Evidência a anexar:** arquivo de registro sem dado pessoal e link da PR · **Rollback:** reverter a PR do registro · **Se travar:** regra 11.

### E173 — Revisão comercial das oito fichas e dos textos institucionais

- **Rastreio:** P-187
- **Onda / ordem:** onda 6 · depois de E061 · paralelizável com E170, E172, E174
- **Objetivo de negócio:** o comercial confirma o que o site promete.
- **Tipo:** coleta-evidência · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** DP11
- **Contexto mínimo:** P-187 (critério 187 do plano de 23/09): O plano ainda diz que as 8 fichas estão pendentes; desde 25/11 as 8 estão aprovadas pelo proprietário, com evidência da fonte. Evidência: `docs/editorial/product-review.json`.
- **Escopo — fazer:**
  1. Só leitura: python3 -c "import json;print(sum(i['status']=='approved' for i in json.load(open('docs/editorial/product-review.json'))['items']))" → 8.
  2. Coleta com pessoa nomeada (dono/comercial): aprovação dos textos institucionais de src/components/Storefront.tsx em docs/audit/<AAAA-MM-DD>-revisao-comercial.md.
  3. PR: gate commercial-product-review → proven com a evidência; Atualizar status/audit do critério 187 em src/lib/plan.json e regenerar docs/PLANO_200_ETAPAS.md/.csv com `node scripts/generate-plan.mjs` (1 PR só de plano).
- **Escopo — NÃO fazer:** Não marcar content-rights como comprovado sem licença; não publicar preço.
- **Arquivos/objetos esperados:** `docs/editorial/product-review.json`, `src/components/Storefront.tsx`, `src/lib/plan.json`, `docs/PLANO_200_ETAPAS.md`, `docs/audit/<data>-revisao-comercial.md` (novo).
- **Checklist de conclusão:**
  - [ ] npm run check:editorial:ready → passa
  - [ ] node -e "const g=require('./docs/governance/release-governance.json').requiredGates.find(x=>x.id==='commercial-product-review');console.log(g.state, g.evidence)" → `proven <caminho existente>`
  - [ ] rg -c "pendentes de aprovação comercial" src/lib/plan.json → 0
  - [ ] Registro arquivado no caminho indicado, sem dado pessoal, e PR mergeada
  - [ ] Inventário atualizado: P-187 → resolvido (E173)
- **Evidência a anexar:** arquivo de registro sem dado pessoal e link da PR · **Rollback:** reverter a PR do registro · **Se travar:** regra 11.

### E174 — Registrar as decisões e os responsáveis da revisão trimestral

- **Rastreio:** OBS-DECIS-01, P-199
- **Onda / ordem:** onda 6 · depois de E069 · paralelizável com E173, E175
- **Objetivo de negócio:** o primeiro ciclo de revisão fica com ata e responsáveis.
- **Tipo:** coleta-evidência · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** DP16
- **Contexto mínimo:** OBS-DECIS-01 (DECISOES_PRODUTO_OPERACAO_2026-09-23.md): Executar e registrar a revisão trimestral (primeira semana útil de janeiro, abril, julho e outubro). P-199 (critério 199 do plano de 23/09): Revisão trimestral executada, com pessoas nomeadas e ata.
- **Escopo — fazer:**
  1. (OBS-DECIS-01) Coleta com o dono: decisão por item (corrigir, retirar ou aceitar) e nome do responsável por papel.
  2. (OBS-DECIS-01) PR de documentação: registrar as decisões e o link da ata em docs/DECISOES_PRODUTO_OPERACAO_2026-09-23.md.
  3. (P-199) Coleta com pessoa nomeada (dono): quem cobre cada papel (coordenação, editorial, comercial, privacidade, engenharia); pessoas ficam fora do repositório público.
- **Escopo — NÃO fazer:** Não registrar métrica comercial ou de audiência que não foi medida (analytics desligado).
- **Arquivos/objetos esperados:** `docs/DECISOES_PRODUTO_OPERACAO_2026-09-23.md`.
- **Checklist de conclusão:**
  - [ ] `test -f docs/revisoes/2027-01.md && rg -c '^\/ ' docs/revisoes/2027-01.md` → 5 ou mais linhas de decisão
  - [ ] ls docs/audit/2027-01-revisao-trimestral.md → existe com as seções métricas, divergências e decisões
  - [ ] Registro arquivado no caminho indicado, sem dado pessoal, e PR mergeada
  - [ ] Inventário atualizado: OBS-DECIS-01, P-199 → resolvido (E174)
- **Evidência a anexar:** arquivo de registro sem dado pessoal e link da PR · **Rollback:** reverter a PR do registro · **Se travar:** regra 11.

### E175 — Coordenação comercial nomeada e treinada no console

- **Rastreio:** P-193
- **Onda / ordem:** onda 6 · depois de E117 · paralelizável com E174
- **Objetivo de negócio:** há titular e substituto que sabem atender um pedido.
- **Tipo:** coleta-evidência · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** DP16
- **Contexto mínimo:** P-193 (critério 193 do plano de 23/09): Papéis, fila, SLA e conciliação estão decididos no papel; falta nomear titular e substituto da Coordenação Comercial Premium, treinar e fazer o exercício (encontrar, assumir e (…). Evidência: `docs/OPERACAO_COMERCIAL_E_SLA.md:12`.
- **Escopo — fazer:**
  1. Coleta com pessoa nomeada (dono): titular e substituto, mantidos fora do repositório público; no repositório, registrar data, papéis preenchidos e quem aprovou em docs/audit/<AAAA-MM-DD>-operacao-comercial.md.
  2. Treino no console /operacoes (aba Leads) com um pedido sintético criado na homologação (P-191): encontrar, mudar a situação e registrar o retorno.
  3. PR: gate named-commercial-owner → proven com a evidência; Atualizar status/audit do critério 193 em src/lib/plan.json e regenerar docs/PLANO_200_ETAPAS.md/.csv com `node scripts/generate-plan.mjs` (1 PR só de plano).
- **Escopo — NÃO fazer:** Nomes, telefones e e-mails de pessoas não entram no repositório público.
- **Arquivos/objetos esperados:** `src/lib/plan.json`, `docs/PLANO_200_ETAPAS.md`, `scripts/generate-plan.mjs`, `docs/audit/<data>-operacao-comercial.md` (novo).
- **Checklist de conclusão:**
  - [ ] ls docs/audit/*-operacao-comercial.md → 1 arquivo com titular e substituto definidos (sim/sim) e o exercício concluído
  - [ ] node -e "const g=require('./docs/governance/release-governance.json').requiredGates.find(x=>x.id==='named-commercial-owner');console.log(g.state, g.evidence)" → `proven <caminho existente>`
  - [ ] Registro arquivado no caminho indicado, sem dado pessoal, e PR mergeada
  - [ ] Inventário atualizado: P-193 → resolvido (E175)
- **Evidência a anexar:** arquivo de registro sem dado pessoal e link da PR · **Rollback:** reverter a PR do registro · **Se travar:** regra 11.

### E176 — Verificação da onda 6: evidências registradas e sem dado pessoal

- **Rastreio:** P-23, P-49, P-50
- **Onda / ordem:** onda 6 · depois de E146, E154, E156 · paralelizável com nenhuma
- **Objetivo de negócio:** o dono confere que cada pesquisa e aprovação tem registro utilizável.
- **Tipo:** verificação · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** os IDs e as evidências estão nas etapas desta onda.
- **Escopo — fazer:**
  1. Listar os arquivos criados em docs/pesquisa/, docs/editorial/ e docs/governance/ e conferir que cada um tem data, papel dos participantes e nenhum nome, e-mail ou telefone de terceiros.
- **Escopo — NÃO fazer:** Não corrigir o que reprovar: reabrir a etapa de origem.
- **Arquivos/objetos esperados:** `docs/pesquisa/<arquivo>` (novo).
- **Checklist de conclusão:**
  - [ ] `ls docs/pesquisa/*.md / wc -l` → ≥6
  - [ ] `rg -c "@" docs/pesquisa` → 0 arquivos com endereço de e-mail
  - [ ] Resultado registrado em `EXECUCAO.md` + decisão de fluxo (seguir / reabrir a etapa de origem)
- **Evidência a anexar:** saída das leituras, com data · **Rollback:** não se aplica (só leitura) · **Se travar:** regra 11.
