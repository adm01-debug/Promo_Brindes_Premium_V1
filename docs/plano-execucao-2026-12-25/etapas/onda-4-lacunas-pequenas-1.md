# Onda 4: Lacunas pequenas de produto, console e testes — E071 a E077

Objetivo: Ajustes de filtro, ficha, console e testes que não dependem de decisão grande. Leia antes as [regras globais](../PLANO_200_ETAPAS.md#4-regras-globais-de-execução); as decisões DPnn estão em [DECISOES_PENDENTES.md](../DECISOES_PENDENTES.md).

Dependências (a seta aponta para a etapa que espera):

```mermaid
graph LR
  E046 --> E071 & E095
  E071 --> E072
  E072 --> E073
  E073 --> E074
  E011 --> E075 & E082 & E085
  E006 --> E076 & E078 & E079 & E080 & E081 & E083 & E089 & E090 & E091 & E093 & E098 & E103
  E061 --> E077
  E083 --> E084
  E016 --> E086
  E007 --> E087 & E101
  E087 --> E088
  E091 --> E092
  E093 --> E094
  E095 --> E096
  E096 --> E097
  E001 --> E099
  E051 --> E100
  E101 --> E102
  E008 --> E102
  E074 --> E104
  E078 --> E104
  E097 --> E104
```

### E071 — Ocasião inexistente no link deixa de abrir o catálogo inteiro em silêncio

- **Rastreio:** SF-03
- **Onda / ordem:** onda 4 · depois de E046 · paralelizável com E075, E077, E078
- **Objetivo de negócio:** um link de coleção digitado errado avisa em vez de mostrar tudo.
- **Tipo:** código-front · **Risco:** R1 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** SF-03 (backlog do Super Filtro): Na API está feito (slug desconhecido → 400). Falta o mesmo cuidado no link da vitrine: /?ocasiao=<slug inexistente> descarta o slug em silêncio, mostra as 8 peças sem aviso e (…). Evidência: `src/components/Storefront.tsx:258-267`.
- **Escopo — fazer:**
  1. PR: em src/components/Storefront.tsx (readDiscoveryUrl), quando 'ocasiao' trouxer slug desconhecido, remover o parâmetro da URL por replaceState e exibir aviso em região de status ('Esta curadoria não existe mais; mostrando todas as peças').
  2. No mesmo PR: teste em tests/storefront.spec.ts abrindo /?ocasiao=nao-existe e conferindo o aviso, as 8 peças e a URL sem 'ocasiao='.
- **Escopo — NÃO fazer:** Não mudar a API (já responde 400) nem aceitar slug livre.
- **Arquivos/objetos esperados:** `src/components/Storefront.tsx`, `tests/storefront.spec.ts`.
- **Checklist de conclusão:**
  - [ ] npx playwright test tests/storefront.spec.ts -g "ocasião inválida" → passa nos 3 motores
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário atualizado: SF-03 → resolvido (E071)
- **Evidência a anexar:** PR, deploy e captura do comportamento no ar · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E072 — Botão para limpar todas as ocasiões de uma vez

- **Rastreio:** SF-08
- **Onda / ordem:** onda 4 · depois de E071 · paralelizável com E075, E077, E078
- **Objetivo de negócio:** o comprador desfaz um filtro com um toque.
- **Tipo:** código-front · **Risco:** R1 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** SF-08 (backlog do Super Filtro): Existem remover opção (chips) e limpar tudo, com a ordenação preservada. Falta 'limpar a dimensão' para ocasiões (única dimensão com várias opções): com 3 ocasiões marcadas é (…). Evidência: `src/components/Storefront.tsx:1063-1125`.
- **Escopo — fazer:**
  1. PR: botão 'Limpar ocasiões' no fieldset Ocasião de src/components/CatalogFilters.tsx (visível com 2 ou mais marcadas), chamando onChange({...value, occasions: []}).
  2. No mesmo PR: teste em tests/storefront.spec.ts marcando 2 ocasiões, limpando a dimensão e conferindo que categoria e ordenação continuam na URL.
- **Escopo — NÃO fazer:** Não acrescentar toast a cada remoção; a região de status já existe.
- **Arquivos/objetos esperados:** `src/components/CatalogFilters.tsx`, `tests/storefront.spec.ts`.
- **Checklist de conclusão:**
  - [ ] grep -c 'Limpar ocasiões' src/components/CatalogFilters.tsx → 1
  - [ ] npx playwright test tests/storefront.spec.ts -g "limpar ocasiões" → passa nos 3 motores
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário atualizado: SF-08 → resolvido (E072)
- **Evidência a anexar:** PR, deploy e captura do comportamento no ar · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E073 — Lista vazia diz qual preferência retirar e oferece o briefing

- **Rastreio:** OBS-SFAUD-01
- **Onda / ordem:** onda 4 · depois de E072 · paralelizável com E075, E077, E078
- **Objetivo de negócio:** quem não acha nada sabe o próximo passo.
- **Tipo:** código-front · **Risco:** R1 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-SFAUD-01 (AUDITORIA_SUPER_FILTRO.md): A lista vazia hoje diz 'Vamos encontrar outra possibilidade' e só oferece 'Explorar todas as peças' (limpa tudo). Evidência: `src/components/Storefront.tsx:1284-1312`.
- **Escopo — fazer:**
  1. PR: em src/components/Storefront.tsx, com filtros ativos e zero resultado, trocar o texto por 'Nenhuma peça atende a esta combinação. Remova uma preferência para ampliar a seleção.' e listar os filtros ativos como botões de remover; manter 'Explorar todas as peças'.
  2. No mesmo PR: teste em tests/storefront.spec.ts com /?q=garrafa&categoria=Escrita (0 resultado) removendo um critério pelo estado vazio e vendo resultado.
- **Escopo — NÃO fazer:** Não publicar telefone, WhatsApp ou e-mail sem dono comercial aprovado.
- **Arquivos/objetos esperados:** `src/components/Storefront.tsx`, `tests/storefront.spec.ts`.
- **Checklist de conclusão:**
  - [ ] grep -c 'Remova uma preferência' src/components/Storefront.tsx → 1
  - [ ] npx playwright test tests/storefront.spec.ts -g "lista vazia" → passa nos 3 motores
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário atualizado: OBS-SFAUD-01 → resolvido (E073)
- **Evidência a anexar:** PR, deploy e captura do comportamento no ar · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E074 — Anunciar o total de resultados para leitor de tela

- **Rastreio:** OBS-SFAUD-02
- **Onda / ordem:** onda 4 · depois de E073 · paralelizável com E079–E081
- **Objetivo de negócio:** quem usa leitor de tela ouve quantas peças o filtro encontrou.
- **Tipo:** código-front · **Risco:** R1 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-SFAUD-02 (AUDITORIA_SUPER_FILTRO.md): Durante a consulta há 'Atualizando curadoria…' em região de status, mas quando termina nada é anunciado: o total fica num texto comum e some quando não há filtro ativo. Evidência: `src/components/Storefront.tsx:1144-1148`.
- **Escopo — fazer:**
  1. PR: em src/components/Storefront.tsx, manter um parágrafo role="status" que, ao fim de cada consulta com sucesso, diga '<N> peças encontradas.' (sem repetir a cada tecla; uma vez por resposta).
  2. No mesmo PR: teste em tests/storefront.spec.ts filtrando por 'Escrita' e esperando o status '2 peças encontradas.'.
- **Escopo — NÃO fazer:** Não mover o foco a cada filtro; não usar aria-live assertivo.
- **Arquivos/objetos esperados:** `src/components/Storefront.tsx`, `tests/storefront.spec.ts`.
- **Checklist de conclusão:**
  - [ ] npx playwright test tests/storefront.spec.ts -g "anuncia o total" → passa nos 3 motores
  - [ ] npx playwright test tests/storefront.spec.ts -g "axe: home" → passa
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário atualizado: OBS-SFAUD-02 → resolvido (E074)
- **Evidência a anexar:** PR, deploy e captura do comportamento no ar · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E075 — Data pública "dados confirmados em" acompanha a última revisão

- **Rastreio:** OBS-ORIGEM-03
- **Onda / ordem:** onda 4 · depois de E011 · paralelizável com E071–E073
- **Objetivo de negócio:** a ficha deixa de mostrar uma data de setembro para dados revistos em novembro.
- **Tipo:** script · **Risco:** R1 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** DP26
- **Contexto mínimo:** OBS-ORIGEM-03 (CATALOGO_ORIGEM_SOMENTE_LEITURA.md): O site mostra 20/09/2026 em toda ficha e usa essa data no sitemap, mas o snapshot foi alterado em 25/11 e 26/11 (aprovação das fichas e ficha técnica) e é conferido com a gestão (…). Evidência: `src/lib/products.json`.
- **Escopo — fazer:**
  1. PR: atualizar sourceDate das 8 peças em src/lib/products.json para a data da última revisão (25/11/2026) e, no mesmo PR, docs/editorial/product-review.json (sourceDate, reviewedSourceDate, sourceDigest), como exige scripts/check-editorial-review.mjs.
  2. No mesmo PR: regra em scripts/check-editorial-review.mjs ou no guia docs/editorial/README.md dizendo que toda mudança de snapshot atualiza sourceDate.
  3. Depois do merge, a réplica diária leva source_date ao banco premium; conferir a ficha pública.
- **Escopo — NÃO fazer:** Não mostrar ao público a hora da réplica como se fosse garantia de estoque ou preço.
- **Arquivos/objetos esperados:** `src/lib/products.json`, `scripts/check-editorial-review.mjs`.
- **Checklist de conclusão:**
  - [ ] npm run check:editorial → passa
  - [ ] python3 -I -c "import json;print({p['sourceDate'] for p in json.load(open('src/lib/products.json'))})" → uma única data, igual à da última revisão
  - [ ] npm run check:editorial:live → 8 publicados iguais ao snapshot (depois da réplica)
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Execução real com saída anexada (comando ou run)
  - [ ] Inventário atualizado: OBS-ORIGEM-03 → resolvido (E075)
- **Evidência a anexar:** link da PR e saída da execução real · **Rollback:** reverter a PR; a próxima execução usa a versão anterior · **Se travar:** regra 11.

### E076 — Console entra na matriz de acessibilidade

- **Rastreio:** OBS-A11Y-02
- **Onda / ordem:** onda 4 · depois de E006 · paralelizável com E079–E081
- **Objetivo de negócio:** a tela interna passa pelos mesmos testes de acessibilidade das públicas.
- **Tipo:** teste · **Risco:** R1 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-A11Y-02 (AUDITORIA_ACESSIBILIDADE_CONTEUDO.md): O console entrou em 26/11 sem passar pela matriz: os testes de 320 px, alvo mínimo e axe percorrem só as 5 rotas públicas, e tests/console.spec.ts não tem verificação de (…). Evidência: `tests/storefront.spec.ts:799-805`.
- **Escopo — fazer:**
  1. PR de teste: em tests/console.spec.ts acrescentar um caso com sessão aberta que verifica `main` único, H1 único, ausência de rolagem horizontal em 390 px e AxeBuilder com as mesmas tags de tests/storefront.spec.ts.
  2. Corrigir na mesma PR as violações que o axe apontar em src/components/OperationsConsole.tsx e src/app/operacoes/operacoes.css.
- **Escopo — NÃO fazer:** Não tornar o console público nem mudar a autenticação.
- **Arquivos/objetos esperados:** `tests/console.spec.ts`, `tests/storefront.spec.ts`, `src/components/OperationsConsole.tsx`, `src/app/operacoes/operacoes.css`.
- **Checklist de conclusão:**
  - [ ] `rg -c 'AxeBuilder' tests/console.spec.ts` → 1 ou mais
  - [ ] `npx playwright test tests/console.spec.ts --project=chromium` → todos passam
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Run na `main` com o teste ou passo novo executado (link)
  - [ ] Inventário atualizado: OBS-A11Y-02 → resolvido (E076)
- **Evidência a anexar:** link da PR e do run com o teste executado · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E077 — Gate editorial de lançamento passa a exigir direitos e aprovação comercial

- **Rastreio:** OBS-EDIT-02
- **Onda / ordem:** onda 4 · depois de E061 · paralelizável com E071–E073
- **Objetivo de negócio:** o comando que diz "pronto para lançar" deixa de passar sem licença de imagem.
- **Tipo:** script · **Risco:** R1 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** DP11
- **Contexto mínimo:** OBS-EDIT-02 (README.md): `npm run check:editorial:ready` passa hoje com direitos não documentados, porque o script só confere se os campos de evidência têm texto. Evidência: `scripts/check-editorial-review.mjs:39-58`.
- **Escopo — fazer:**
  1. PR de script e registro: acrescentar `rightsStatus` e `commercialStatus` (pending/approved) aos 8 itens de docs/editorial/product-review.json, todos pending; em scripts/check-editorial-review.mjs validar os campos e fazer `--ready` falhar se algum não for approved.
  2. Mesma PR: ajustar docs/editorial/README.md e o achado do KPI 'Saúde do catálogo'; CI verde (depende de P-115).
- **Escopo — NÃO fazer:** Não alterar o `status` editorial nem os `sourceDigest`. O gate `--ready` não roda no CI; não incluí-lo no quality.yml.
- **Arquivos/objetos esperados:** `scripts/check-editorial-review.mjs`.
- **Checklist de conclusão:**
  - [ ] `npm run check:editorial` → válido
  - [ ] `npm run check:editorial:ready` → falha com '8 produtos' enquanto não houver licença (exit 1)
  - [ ] `node -e "const r=require('./docs/editorial/product-review.json').items;process.exit(r.every(i=>i.rightsStatus)?0:1)"` → exit 0
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Execução real com saída anexada (comando ou run)
  - [ ] Inventário atualizado: OBS-EDIT-02 → resolvido (E077)
- **Evidência a anexar:** link da PR e saída da execução real · **Rollback:** reverter a PR; a próxima execução usa a versão anterior · **Se travar:** regra 11.
