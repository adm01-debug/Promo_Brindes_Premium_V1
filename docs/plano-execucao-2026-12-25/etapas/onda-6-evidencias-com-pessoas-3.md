# Onda 6: Evidências com pessoas — E159 a E167

Objetivo: Pesquisa, direitos de imagem e aprovações que só pessoas podem dar ficam registradas. Leia antes as [regras globais](../PLANO_200_ETAPAS.md#4-regras-globais-de-execução); as decisões DPnn estão em [DECISOES_PENDENTES.md](../DECISOES_PENDENTES.md).

### E159 — Registrar os testes da home e da decisão de produto

- **Rastreio:** P-80, P-77, P-100
- **Onda / ordem:** onda 6 · depois de E158 · paralelizável com nenhuma
- **Objetivo de negócio:** sabe-se se o comprador entende a oferta e o próximo passo.
- **Tipo:** coleta-evidência · **Risco:** R0 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** DP17
- **Contexto mínimo:** P-80 (critério 80 do plano de 23/09): Validar a home com cinco compradores sem explicação do moderador. P-77 (critério 77 do plano de 23/09): Testar se o comprador descreve o próximo passo depois de ler a seção de processo. P-100 (critério 100 do plano de 23/09): Validar com compradores a decisão de produto (inclusões, mínimo, próxima ação).
- **Escopo — fazer:**
  1. (P-80) Coleta com o dono: 5 sessões de 15 min na prévia publicada.
  2. (P-80) PR de documentação: resultados e lista de ajustes.
  3. (P-77) Executar junto com P-80, incluindo a pergunta 'o que acontece depois que você baixa o briefing?'.
  4. (P-100) Coleta com o dono: mesma rodada de P-80.
- **Escopo — NÃO fazer:** Repositório público: não gravar nome, e-mail, telefone nem empresa de participante; usar códigos (C1, V1...), papel e segmento. Não inventar resultado de pesquisa nem marcar a etapa como done sem o arquivo de evidência.
- **Arquivos/objetos esperados:** ⚠️ confirmar na execução (prováveis: `src/lib/plan.json`, `src/components/Storefront.tsx`).
- **Checklist de conclusão:**
  - [ ] `rg -c '^## Participante C[0-9]' docs/pesquisa/teste-home.md` → 5 ou mais
  - [ ] `rg -c 'próximo passo' docs/pesquisa/teste-home.md` → 1 ou mais
  - [ ] `rg -c '^## Participante C[0-9]' docs/pesquisa/teste-decisao-produto.md` → 5 ou mais
  - [ ] Registro arquivado no caminho indicado, sem dado pessoal, e PR mergeada
  - [ ] Inventário atualizado: P-80, P-77, P-100 → resolvido (E159)
- **Evidência a anexar:** arquivo de registro sem dado pessoal e link da PR · **Rollback:** reverter a PR do registro · **Se travar:** regra 11.

### E160 — Briefing preenchido em celulares reais com teclado aberto

- **Rastreio:** P-57
- **Onda / ordem:** onda 6 · depois de E098 · paralelizável com E158, E161, E162
- **Objetivo de negócio:** o formulário funciona no aparelho do cliente, não só no computador.
- **Tipo:** coleta-evidência · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** DP17
- **Contexto mínimo:** P-57 (critério 57 do plano de 23/09): Só há automação em navegador de mesa com viewport reduzido (playwright.config.ts usa Desktop Chrome/Firefox/Safari). Evidência: `tests/storefront.spec.ts:159`.
- **Escopo — fazer:**
  1. PR de documentação: docs/pesquisa/teste-teclado-virtual.md com a lista de campos do briefing e o que observar.
  2. Coleta com o dono: executar a lista em 1 Android e 1 iPhone e devolver resultado por campo.
- **Escopo — NÃO fazer:** Emulação não substitui o aparelho: não marcar done só com o projeto móvel do Playwright.
- **Arquivos/objetos esperados:** `docs/pesquisa/teste-teclado-virtual.md` (novo).
- **Checklist de conclusão:**
  - [ ] `rg -c 'Pixel 7' playwright.config.ts` → 1
  - [ ] `rg -c '^\/ (Android/iPhone)' docs/pesquisa/teste-teclado-virtual.md` → 2 ou mais
  - [ ] Registro arquivado no caminho indicado, sem dado pessoal, e PR mergeada
  - [ ] Inventário atualizado: P-57 → resolvido (E160)
- **Evidência a anexar:** arquivo de registro sem dado pessoal e link da PR · **Rollback:** reverter a PR do registro · **Se travar:** regra 11.

### E161 — Jornada em Safari e com leitor de tela em aparelhos reais

- **Rastreio:** P-185
- **Onda / ordem:** onda 6 · depois de E019 · paralelizável com E158, E160, E163
- **Objetivo de negócio:** o site é conferido nos navegadores que os clientes usam.
- **Tipo:** coleta-evidência · **Risco:** R0 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** DP17
- **Contexto mínimo:** P-185 (critério 185 do plano de 23/09): O plano cita 71 jornadas; hoje são 81 por motor (243 execuções). A matriz automatizada está reprovada desde 03/12 pelo teste de data fixa (P-183) e houve 1 falha intermitente no (…). Evidência: `docs/VALIDACAO.md:13`.
- **Escopo — fazer:**
  1. Coleta com pessoa nomeada: 5 tarefas (buscar, filtrar, selecionar, briefing, ficha) em iPhone/Safari, Android/Chrome e Mac/Safari com VoiceOver ou TalkBack; registrar versão, tarefa e resultado em docs/audit/<AAAA-MM-DD>-aparelhos-reais.md.
  2. PR por falha encontrada, com teste em tests/storefront.spec.ts quando reproduzível.
- **Escopo — NÃO fazer:** Não mascarar falha determinística com retry; não remover motor da matriz.
- **Arquivos/objetos esperados:** `tests/storefront.spec.ts`, `docs/audit/<data>-aparelhos-reais.md` (novo).
- **Checklist de conclusão:**
  - [ ] run Quality gates na main = success com 243 execuções
  - [ ] ls docs/audit/*-aparelhos-reais.md → 1 arquivo com ≥3 aparelhos e versões
  - [ ] Registro arquivado no caminho indicado, sem dado pessoal, e PR mergeada
  - [ ] Inventário atualizado: P-185 → resolvido (E161)
- **Evidência a anexar:** arquivo de registro sem dado pessoal e link da PR · **Rollback:** reverter a PR do registro · **Se travar:** regra 11.

### E162 — Sessões com pessoas que usam tecnologia assistiva

- **Rastreio:** P-180, SF-26
- **Onda / ordem:** onda 6 · depois de E074 · paralelizável com E160, E163, E166
- **Objetivo de negócio:** barreiras que o teste automático não vê são encontradas e corrigidas.
- **Tipo:** coleta-evidência · **Risco:** R0 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** DP17
- **Contexto mínimo:** P-180 (critério 180 do plano de 23/09): Validar o site com pessoas que usam tecnologia assistiva. SF-26 (backlog do Super Filtro): Acessibilidade e regressão da jornada dos filtros, com homologação manual.
- **Escopo — fazer:**
  1. (P-180) PR só de docs: roteiro de 5 tarefas (buscar, filtrar, selecionar, preencher e baixar o briefing, abrir uma ficha) em docs/audit/<AAAA-MM-DD>-sessoes-tecnologia-assistiva.md.
  2. (P-180) Coleta com pessoas nomeadas: executar as sessões e registrar achados por tarefa, sem dado pessoal do participante.
  3. (P-180) PR por achado crítico corrigido, com teste em tests/storefront.spec.ts quando reproduzível.
  4. (SF-26) Sessão manual (pessoa nomeada pelo dono) na prévia publicada: abrir filtro, combinar ocasião+tipo+quantidade, remover um chip, limpar, provocar lista vazia, abrir ficha, incluir no projeto, baixar briefing; com leitor de tela, zoom 200% e teclado virtual.
  5. (SF-26) Registrar em docs/audit/<data>-homologacao-acessibilidade-filtros.md: data, pessoa, aparelho/navegador/leitor, passo, resultado, falhas.
- **Escopo — NÃO fazer:** Não declarar conformidade WCAG integral; sem gravar dado pessoal de participante no repositório.
- **Arquivos/objetos esperados:** `tests/storefront.spec.ts`, `docs/audit/<data>-sessoes-tecnologia-assistiva.md` (novo), `docs/audit/<data>-homologacao-acessibilidade-filtros.md` (novo).
- **Checklist de conclusão:**
  - [ ] ls docs/audit/*-sessoes-tecnologia-assistiva.md → 1 arquivo com ≥3 sessões e achados classificados
  - [ ] npm run test:e2e → passa após as correções
  - [ ] arquivo docs/audit/*-homologacao-acessibilidade-filtros.md existe com os campos data, pessoa, leitor de tela, passos e resultado
  - [ ] npx playwright test tests/storefront.spec.ts -g "axe: painel de filtros" → passa
  - [ ] Registro arquivado no caminho indicado, sem dado pessoal, e PR mergeada
  - [ ] Inventário atualizado: P-180, SF-26 → resolvido (E162)
- **Evidência a anexar:** arquivo de registro sem dado pessoal e link da PR · **Rollback:** reverter a PR do registro · **Se travar:** regra 11.

### E163 — Vendedores e compradores usam os filtros em tarefas reais

- **Rastreio:** SF-29
- **Onda / ordem:** onda 6 · depois de E074 · paralelizável com E161, E162, E164
- **Objetivo de negócio:** os filtros são vistos em uso antes de se investir em novos.
- **Tipo:** coleta-evidência · **Risco:** R0 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** DP17
- **Contexto mínimo:** SF-29 (backlog do Super Filtro): Nunca aconteceu: a auditoria não teve sessão autenticada no V4 nem participantes. Falta a sessão com vendedores e compradores fazendo tarefas reais na vitrine e o registro das (…). Evidência: `docs/AUDITORIA_SUPER_FILTRO.md:29-30`.
- **Escopo — fazer:**
  1. Coleta de evidência (coordenação comercial nomeada pelo dono): sessão com roteiro de 5 tarefas (achar por ocasião, por quantidade, por SKU, montar seleção, baixar briefing); anotar tempo e falha por tarefa.
  2. Registrar em docs/audit/<data>-piloto-filtros.md (data, participantes por papel, versão/commit publicado, tarefas, falhas) e apontar o arquivo em evidence dos gates seller-pilot e buyer-pilot de docs/governance/release-governance.json.
  3. Cada falha observada vira item próprio com teste.
- **Escopo — NÃO fazer:** Não usar credencial de terceiros para entrar no V4; não inferir o deploy pelo checkout.
- **Arquivos/objetos esperados:** `docs/governance/release-governance.json`, `docs/audit/<data>-piloto-filtros.md` (novo).
- **Checklist de conclusão:**
  - [ ] docs/audit/*-piloto-filtros.md existe com participantes, commit publicado e resultado por tarefa
  - [ ] npm run check:governance → passa com evidence preenchido nos dois gates
  - [ ] Registro arquivado no caminho indicado, sem dado pessoal, e PR mergeada
  - [ ] Inventário atualizado: SF-29 → resolvido (E163)
- **Evidência a anexar:** arquivo de registro sem dado pessoal e link da PR · **Rollback:** reverter a PR do registro · **Se travar:** regra 11.

### E164 — Validar no site as regras de mínimo aprovadas

- **Rastreio:** P-45
- **Onda / ordem:** onda 6 · depois de E150 · paralelizável com E163, E166, E167
- **Objetivo de negócio:** o comprador é avisado quando a quantidade não fecha com a embalagem ou a gravação.
- **Tipo:** código-front · **Risco:** R1 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** DP18
- **Contexto mínimo:** P-45 (critério 45 do plano de 23/09): O site aplica só `minimum` (min_quantity da origem). `min_order_quantity`, múltiplo de embalagem e mínimo por técnica não são lidos nem modelados. Evidência: `scripts/lib/catalog-source.mjs:3-4`.
- **Escopo — fazer:**
  1. PR de front e contrato (só com a tabela aprovada): novos campos no snapshot e validação combinada em src/lib/catalog.ts, com teste em tests/storefront.spec.ts.
- **Escopo — NÃO fazer:** Não deduzir múltiplo ou mínimo de gravação a partir de descrição. Sem migration antes da regra aprovada.
- **Arquivos/objetos esperados:** `src/lib/catalog.ts`, `tests/storefront.spec.ts`.
- **Checklist de conclusão:**
  - [ ] `rg -c 'múltiplo' docs/CONTRATO_CATALOGO_PUBLICO_V1.md` → 1 ou mais
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário atualizado: P-45 → resolvido (E164)
- **Evidência a anexar:** PR, deploy e captura do comportamento no ar · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E165 — Técnica e área de gravação por peça na ficha

- **Rastreio:** P-98, P-101
- **Onda / ordem:** onda 6 · depois de E150 · paralelizável com nenhuma
- **Objetivo de negócio:** a ficha diz como cada peça pode ser personalizada.
- **Tipo:** código-front · **Risco:** R1 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** DP18
- **Contexto mínimo:** P-98 (critério 98 do plano de 23/09): A ficha diz só 'Possibilidades sob consulta'. Falta a elegibilidade aprovada por SKU (técnica, área, limite), que depende do mapeamento de P-101. Evidência: `src/app/produtos/[slug]/page.tsx:185-190`. Relacionados: P-101.
- **Escopo — fazer:**
  1. PR de contrato e front: campos de técnica/área no snapshot e na ficha, com 'A confirmar' quando ausente.
- **Escopo — NÃO fazer:** Não listar técnica universal (D02).
- **Arquivos/objetos esperados:** ⚠️ confirmar na execução (prováveis: `src/app/produtos/[slug]/page.tsx`, `src/lib/products.json`).
- **Checklist de conclusão:**
  - [ ] `node -e "const p=require('./src/lib/products.json');process.exit(p.every(x=>Array.isArray(x.techniques))?0:1)"` → exit 0
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário atualizado: P-101, P-98 → resolvido (E165)
- **Evidência a anexar:** PR, deploy e captura do comportamento no ar · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E166 — Regra de antecedência mínima aplicada ao briefing

- **Rastreio:** OBS-REV-01
- **Onda / ordem:** onda 6 · depois de E081, E147 · paralelizável com E162, E164, E167
- **Objetivo de negócio:** o comprador é avisado quando o prazo pedido é curto demais.
- **Tipo:** código-servidor · **Risco:** R1 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** DP18
- **Contexto mínimo:** OBS-REV-01 (REVISAO_EXAUSTIVA_PLANO.md): Só existem duas regras: data válida no calendário e recebimento não posterior ao evento. A recusa de data passada depende do atributo `min` do navegador; o servidor não a aplica. Evidência: `src/lib/briefing.ts:142-150`.
- **Escopo — fazer:**
  1. Coleta com o dono: regra de antecedência (dias) por tipo de pedido, junto com P-24.
  2. Com a regra aprovada, acrescentar o aviso de prazo curto no cliente e no servidor e registrar a regra em docs/CONTRATO_BRIEFING_V1.md.
- **Escopo — NÃO fazer:** Não prometer prazo de produção no texto. Não mudar o contrato do webhook sem nova versão.
- **Arquivos/objetos esperados:** `docs/CONTRATO_BRIEFING_V1.md`.
- **Checklist de conclusão:**
  - [ ] `node scripts/audit-plan-scenarios.mjs` → todos aprovados, incluindo 'data passada recusada'
  - [ ] `rg -c 'antecedência' docs/CONTRATO_BRIEFING_V1.md` → 1 ou mais
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário atualizado: OBS-REV-01 → resolvido (E166)
- **Evidência a anexar:** PR, deploy e resposta real da rota · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E167 — Galeria de fotos: origem decidida e migration preparada

- **Rastreio:** APV1-07, P-93
- **Onda / ordem:** onda 6 · depois de E154 · paralelizável com E164, E166, E169
- **Objetivo de negócio:** a ficha poderá mostrar mais de uma foto por peça.
- **Tipo:** migration-preparo · **Risco:** R3 · **Esforço:** M · **Aprovação humana:** sim
- **Decisão pendente:** DP12
- **Contexto mínimo:** APV1-07 (backlog de aproveitamento, 28/11): A ficha mostra uma única imagem e o contrato tem só o campo `image`. Não há fotos adicionais com direito de uso; sem elas não existe o que mostrar. Evidência: `src/lib/catalog.ts:23`. Relacionados: P-93.
- **Escopo — fazer:**
  1. Coleta de evidência com o responsável editorial (nome a registrar): ao menos 2 fotos extras por SKU com licença, referência anotada em docs/editorial/product-review.json.
  2. PR de preparação: migration aditiva (coluna gallery text[] com check de caminho /images/) + script de volta + pgTAP; atualizar docs/CONTRATO_CATALOGO_PUBLICO_V1.md e subir CATALOG_CONTRACT_VERSION.
- **Escopo — NÃO fazer:** Não reaproveitar fotos do V1 sem licença; não portar o componente de galeria do V1 (role=list com botões soltos).
- **Arquivos/objetos esperados:** `supabase/migrations/<timestamp>_<slug>.sql` (novo), `docs/editorial/product-review.json`, `docs/CONTRATO_CATALOGO_PUBLICO_V1.md`.
- **Checklist de conclusão:**
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] `git diff --stat` da PR mostra só os arquivos desta etapa
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Teste de banco local verde e instrução de volta na PR
  - [ ] Inventário: parte de APV1-07, P-93 anotada (E167)
- **Evidência a anexar:** PR com a migration, o teste de banco e a instrução de volta · **Rollback:** fechar ou reverter a PR; nada foi aplicado no banco · **Se travar:** regra 11.
