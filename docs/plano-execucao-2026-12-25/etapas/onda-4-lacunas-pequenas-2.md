# Onda 4: Lacunas pequenas de produto, console e testes — E078 a E085

Objetivo: Ajustes de filtro, ficha, console e testes que não dependem de decisão grande. Leia antes as [regras globais](../PLANO_200_ETAPAS.md#4-regras-globais-de-execução); as decisões DPnn estão em [DECISOES_PENDENTES.md](../DECISOES_PENDENTES.md).

### E078 — Endereço público correto nos metadados (canonical e imagem social)

- **Rastreio:** P-154
- **Onda / ordem:** onda 4 · depois de E006 · paralelizável com E071–E073
- **Objetivo de negócio:** os links compartilhados deixam de apontar para um endereço local.
- **Tipo:** código-servidor · **Risco:** R1 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** P-154 (critério 154 do plano de 23/09): Sem domínio comercial aprovado, a base dos metadados cai para http://localhost:3100; como a URL pública rejeita endereços .vercel.app, o deploy atual gera canonical e imagem (…). Evidência: `src/app/layout.tsx:13`.
- **Escopo — fazer:**
  1. PR: mover a escolha da base para uma função pura em src/lib/runtime-environment.mjs (domínio aprovado; senão o host de produção do projeto na Vercel em https; senão localhost só fora da Vercel) e usá-la em src/app/layout.tsx:13; casos novos em scripts/tests/runtime-environment.test.mjs.
  2. Conferir no ambiente publicado depois do deploy (acesso protegido): a home não contém `localhost`.
- **Escopo — NÃO fazer:** Não ligar indexação; publicSiteOrigin() continua recusando .vercel.app para robots e sitemap.
- **Arquivos/objetos esperados:** `src/lib/runtime-environment.mjs`, `src/app/layout.tsx`, `scripts/tests/runtime-environment.test.mjs`.
- **Checklist de conclusão:**
  - [ ] npm run test:runtime-environment → passa com os casos novos
  - [ ] curl -s https://<alias de produção>/ / grep -c 'localhost:3100' → 0
  - [ ] npm run test:e2e -- tests/public-api.spec.ts → passa
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário: parte de P-154 anotada (E078)
- **Evidência a anexar:** PR, deploy e resposta real da rota · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E079 — Dados estruturados da ficha com marca confirmada e material

- **Rastreio:** P-155
- **Onda / ordem:** onda 4 · depois de E006 · paralelizável com E074, E076, E080
- **Objetivo de negócio:** os buscadores recebem a marca certa de cada peça quando a indexação for liberada.
- **Tipo:** código-servidor · **Risco:** R1 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** DP25
- **Contexto mínimo:** P-155 (critério 155 do plano de 23/09): Offer e avaliação continuam ausentes (correto, D03). Sobra: (a) `brand` é fixo "Promo Brindes" para todas as peças, embora a conferência editorial de 25/11 tenha lido a marca de (…). Evidência: `src/app/produtos/[slug]/page.tsx:104-112`.
- **Escopo — fazer:**
  1. PR: em src/app/produtos/[slug]/page.tsx:104-112 emitir `brand` só com marca confirmada e acrescentar `material` e `weight` a partir de product.materials e product.weightG; se a marca entrar em src/lib/products.json, recalcular o sourceDigest em docs/editorial/product-review.json.
  2. PR (mesmo): tests/public-api.spec.ts confere que o JSON-LD da ficha não tem Offer/aggregateRating e que `brand` é a esperada ou ausente.
  3. Coleta: validar as 8 fichas no validador do schema.org e registrar em docs/audit/<AAAA-MM-DD>-schema-validacao.md.
- **Escopo — NÃO fazer:** Sem Offer, preço, disponibilidade ou avaliação; não mexer na indexação.
- **Arquivos/objetos esperados:** `src/app/produtos/[slug]/page.tsx`, `src/lib/products.json`, `tests/public-api.spec.ts`, `docs/audit/<data>-schema-validacao.md` (novo).
- **Checklist de conclusão:**
  - [ ] npm run check:editorial → passa
  - [ ] npm run test:e2e -- tests/public-api.spec.ts → passa
  - [ ] rg -c 'Offer/aggregateRating' 'src/app/produtos/[slug]/page.tsx' → 0
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário atualizado: P-155 → resolvido (E079)
- **Evidência a anexar:** PR, deploy e resposta real da rota · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E080 — Robots exclui o console e a API no modo indexável

- **Rastreio:** P-156
- **Onda / ordem:** onda 4 · depois de E006 · paralelizável com E074, E076, E079
- **Objetivo de negócio:** quando a indexação for ligada, a área interna já estará fora dos buscadores.
- **Tipo:** código-servidor · **Risco:** R1 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** P-156 (critério 156 do plano de 23/09): A implementação existe e está desligada por D07. Ligar depende de domínio (P-191), direitos (P-49), política (P-147) e dos 13 gates. Evidência: `src/app/robots.ts:5-13`.
- **Escopo — fazer:**
  1. PR (pode ir já, sem mudar a decisão): src/app/robots.ts inclui `/operacoes` e `/api/` no disallow do modo indexável; docs/POLITICA_DE_URLS_E_CANONICAL.md ganha a linha do console (noindex, fora do sitemap, 404 sem o gate).
  2. Verificação: build local com PROMO_PREMIUM_INDEXABLE=true e URL https sintética, como em docs/audit/2026-09-22-regression-scenarios.md:9, e conferir robots e sitemap gerados.
- **Escopo — NÃO fazer:** Não ligar a indexação (D07 continua valendo).
- **Arquivos/objetos esperados:** `src/app/robots.ts`.
- **Checklist de conclusão:**
  - [ ] `rg -c "operacoes" src/app/robots.ts` → ≥1
  - [ ] `rg -c "/operacoes" docs/POLITICA_DE_URLS_E_CANONICAL.md` → ≥1
  - [ ] `npm run check:governance` → passa (indexação continua desligada)
  - [ ] Checks verdes; PR mergeada; deploy confirmado
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário atualizado: P-156 → resolvido (E080)
- **Evidência a anexar:** PR, deploy e resposta real da rota · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E081 — Servidor recusa data de recebimento que já passou

- **Rastreio:** OBS-REV-01, APV1-01
- **Onda / ordem:** onda 4 · depois de E006 · paralelizável com E074, E076, E082
- **Objetivo de negócio:** um pedido com data vencida não chega ao comercial só porque o navegador deixou passar.
- **Tipo:** código-servidor · **Risco:** R1 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-REV-01 (REVISAO_EXAUSTIVA_PLANO.md): Só existem duas regras: data válida no calendário e recebimento não posterior ao evento. A recusa de data passada depende do atributo `min` do navegador; o servidor não a aplica. Evidência: `src/lib/briefing.ts:142-150`. Relacionados: APV1-01.
- **Escopo — fazer:**
  1. PR de lógica: em src/lib/briefing.ts recusar data de recebimento anterior a hoje (mesma mensagem do cliente) e, se aprovado, aviso de prazo curto; cenário novo em scripts/audit-plan-scenarios.mjs.
  2. PR de documentação: registrar a regra em docs/CONTRATO_BRIEFING_V1.md.
  3. Fazer só a recusa de data passada. O aviso de prazo curto depende da regra comercial (E166).
  4. No mesmo PR tornar relativas as datas fixas de scripts/audit-plan-scenarios.mjs que o servidor passaria a recusar (⚠ confirmar as linhas na execução).
- **Escopo — NÃO fazer:** Não prometer prazo de produção no texto. Não mudar o contrato do webhook sem nova versão.
- **Arquivos/objetos esperados:** `src/lib/briefing.ts`, `scripts/audit-plan-scenarios.mjs`.
- **Checklist de conclusão:**
  - [ ] `node scripts/audit-plan-scenarios.mjs` → todos aprovados, incluindo 'data passada recusada'
  - [ ] `rg -c 'antecedência' docs/CONTRATO_BRIEFING_V1.md` → 1 ou mais
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário: parte de OBS-REV-01, APV1-01 anotada (E081)
- **Evidência a anexar:** PR, deploy e resposta real da rota · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E082 — Material do SKU 08255 sem alegação contraditória

- **Rastreio:** P-43
- **Onda / ordem:** onda 4 · depois de E011 · paralelizável com E081, E083, E088
- **Objetivo de negócio:** a ficha deixa de afirmar dois materiais diferentes para a mesma capa.
- **Tipo:** script · **Risco:** R1 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** DP13
- **Contexto mínimo:** P-43 (critério 43 do plano de 23/09): PET do 93586 foi resolvido na PR #7 (texto 'tecido rPET', sem '100% reciclado' em campo editorial). Sobra o 08255: a ficha pública mostra 'Couro Legítimo · Couro Sintético (…). Evidência: `src/lib/products.json`.
- **Escopo — fazer:**
  1. Coleta com o dono: ficha técnica do fornecedor do SKU 08255 confirmando o material da capa.
  2. PR (após a réplica voltar, P-42): atualizar `materials` do 08255 em src/lib/products.json, recalcular `sourceDigest` e `materialEvidence` em docs/editorial/product-review.json.
  3. Enquanto a ficha do fornecedor não chegar e se DP13 aprovar: a ficha pública mostra "Material: A confirmar" para o 08255.
- **Escopo — NÃO fazer:** Não editar `materials` só no snapshot sem a origem (o check:catalog-source compara campo a campo). Não escrever no banco doufsxqlfjyuvxuezpln.
- **Arquivos/objetos esperados:** `src/lib/products.json`.
- **Checklist de conclusão:**
  - [ ] `node -e "const r=require('./docs/editorial/product-review.json').items.find(i=>i.sku==='08255');process.exit(/ficha do fornecedor/i.test(r.materialEvidence)?0:1)"` → exit 0
  - [ ] `npm run check:editorial` → Inventário editorial válido
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Execução real com saída anexada (comando ou run)
  - [ ] Inventário atualizado: P-43 → resolvido (E082)
- **Evidência a anexar:** link da PR e saída da execução real · **Rollback:** reverter a PR; a próxima execução usa a versão anterior · **Se travar:** regra 11.

### E083 — Medidas exibidas com separador e unidade padronizados

- **Rastreio:** P-44
- **Onda / ordem:** onda 4 · depois de E006 · paralelizável com E082, E085, E088
- **Objetivo de negócio:** o comprador lê as medidas de todas as peças no mesmo formato.
- **Tipo:** código-front · **Risco:** R1 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** DP14
- **Contexto mínimo:** P-44 (critério 44 do plano de 23/09): Medidas e peso passaram a ser exibidos (PR #9), mas como texto cru do cadastro: '148 x 212 mm' ao lado de cm, 'Cafeteira: 16,5x17x16,5' sem unidade, kits com a medida de um só (…). Evidência: `src/lib/products.json`.
- **Escopo — fazer:**
  1. PR de front: função pura de exibição em src/lib/catalog.ts que padroniza separador e unidade só quando a unidade está presente (sem converter nem completar valor ausente), usada em src/app/produtos/[slug]/page.tsx:168, com teste em scripts/tests.
- **Escopo — NÃO fazer:** Não inventar unidade nem medida. Não criar seletor de variante (D02).
- **Arquivos/objetos esperados:** `src/lib/catalog.ts`, `src/app/produtos/[slug]/page.tsx`.
- **Checklist de conclusão:**
  - [ ] `git diff --stat` da PR mostra só os arquivos desta etapa
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário: parte de P-44 anotada (E083)
- **Evidência a anexar:** PR, deploy e captura do comportamento no ar · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E084 — Alinhar a evidência editorial às medidas publicadas

- **Rastreio:** P-44
- **Onda / ordem:** onda 4 · depois de E083 · paralelizável com E088–E090
- **Objetivo de negócio:** o registro editorial cita a mesma medida que o site mostra.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** P-44 (critério 44 do plano de 23/09): Medidas e peso passaram a ser exibidos (PR #9), mas como texto cru do cadastro: '148 x 212 mm' ao lado de cm, 'Cafeteira: 16,5x17x16,5' sem unidade, kits com a medida de um só (…). Evidência: `src/lib/products.json`.
- **Escopo — fazer:**
  1. PR de documentação: alinhar materialEvidence de docs/editorial/product-review.json à medida publicada (mesma fonte, mesma ordem).
- **Escopo — NÃO fazer:** Não inventar unidade nem medida. Não criar seletor de variante (D02).
- **Arquivos/objetos esperados:** `docs/editorial/product-review.json`.
- **Checklist de conclusão:**
  - [ ] `node -e "const p=require('./src/lib/products.json');process.exit(p.every(x=>/(cm/mm)/.test(x.dimensions//''))?0:1)"` → exit 0
  - [ ] `npm run check:editorial` → válido
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário atualizado: P-44 → resolvido (E084)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E085 — Campo "itens inclusos" no contrato do catálogo e na ficha

- **Rastreio:** P-95
- **Onda / ordem:** onda 4 · depois de E011 · paralelizável com E083, E089, E090
- **Objetivo de negócio:** o comprador de um kit vê o que vem dentro.
- **Tipo:** código-servidor · **Risco:** R2 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** DP14
- **Contexto mínimo:** P-95 (critério 95 do plano de 23/09): O achado de 23/09 ('sem quadro técnico') está superado: a ficha mostra material, medidas, peso e embalagem desde a PR #9. Sobra: embalagem 'A confirmar' nos 8. Evidência: `src/app/produtos/[slug]/page.tsx:157-196`.
- **Escopo — fazer:**
  1. PR de contrato e front: campo `includes` (lista) no snapshot, na projeção de src/lib/site-database.ts e na ficha, com 'A confirmar' quando vazio; teste em tests/public-api.spec.ts.
  2. PR de documentação: recalcular os `sourceDigest` em docs/editorial/product-review.json.
- **Escopo — NÃO fazer:** Não preencher embalagem, capacidade ou itens por dedução da foto. Migration só em PR separada, com volta.
- **Arquivos/objetos esperados:** `src/lib/site-database.ts`, `tests/public-api.spec.ts`.
- **Checklist de conclusão:**
  - [ ] `rg -c 'A confirmar' src/app/produtos/\[slug\]/page.tsx` → 1 (constante mantida)
  - [ ] `npm run check:editorial` → válido
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário: parte de P-95 anotada (E085)
- **Evidência a anexar:** PR, deploy e resposta real da rota · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.
