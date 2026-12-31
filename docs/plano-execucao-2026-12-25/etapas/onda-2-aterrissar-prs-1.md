# Onda 2: Aterrissar o que já está pronto — E025 a E031

Objetivo: As funções paradas em PR desde novembro chegam ao site, uma por vez. Leia antes as [regras globais](../PLANO_200_ETAPAS.md#4-regras-globais-de-execução); as decisões DPnn estão em [DECISOES_PENDENTES.md](../DECISOES_PENDENTES.md).

Dependências (a seta aponta para a etapa que espera):

```mermaid
graph LR
  E001 --> E025
  E006 --> E026 & E027 & E028 & E029 & E045
  E029 --> E030
  E030 --> E031 & E044
  E031 --> E032
  E032 --> E033
  E033 --> E034 & E036 & E037
  E034 --> E035
  E037 --> E038
  E038 --> E039 & E040
  E040 --> E041
  E041 --> E042 & E043 & E046
```

### E025 — Fechar as três PRs de resgate duplicadas (#34, #35, #36)

- **Rastreio:** OBS-PRS-01
- **Onda / ordem:** onda 2 · depois de E001 · paralelizável com nenhuma
- **Objetivo de negócio:** a fila de PRs deixa de ter cópias incompletas do mesmo trabalho.
- **Tipo:** operação-GitHub · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** sim
- **Decisão pendente:** DP06
- **Contexto mínimo:** OBS-PRS-01 (conferência de 31/12): 16 PRs com código pronto e nunca mergeado, todas com a CI vermelha (OBS-CI-01) e com base antiga. Par a par, 37 dos 78 pares entre #20-#32 conflitam. Evidência: `tests/storefront.spec.ts`.
- **Escopo — fazer:**
  1. Reconfirmar por `git diff` que #34, #35 e #36 não trazem nada além do que está nas PRs #22 a #26 (base d7af2f7; arquivos ausentes na árvore).
  2. Com o sim do dono, fechar as três sem merge, com comentário dizendo qual PR contém o mesmo conteúdo. Não apagar as branches.
- **Escopo — NÃO fazer:** Não apagar branch de outro agente; não mergear nenhuma das três.
- **Arquivos/objetos esperados:** PRs citadas (nenhum arquivo).
- **Checklist de conclusão:**
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] PRs #34, #35 e #36 com estado closed e comentário com o link da PR equivalente
  - [ ] Estado final de cada PR conferido no GitHub
  - [ ] Inventário: parte de OBS-PRS-01 anotada (E025)
- **Evidência a anexar:** link das PRs com o estado final · **Rollback:** reabrir a PR fechada · **Se travar:** regra 11.

### E026 — Trava de SSR e de SDK de autenticação no orçamento de desempenho (PR #28)

- **Rastreio:** APV1-26
- **Onda / ordem:** onda 2 · depois de E006 · paralelizável com E027–E029
- **Objetivo de negócio:** a vitrine não fica mais pesada sem que a verificação acuse.
- **Tipo:** script · **Risco:** R1 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** APV1-26 (backlog de aproveitamento, 28/11): Na main o HTML inicial já traz o conteúdo (teste de navegador) e o orçamento por rota roda no CI; não há SDK de autenticação instalado. Evidência: `tests/public-api.spec.ts:420`.
- **Escopo — fazer:**
  1. Só leitura: `git fetch origin pull/28/head && git diff origin/main...FETCH_HEAD`.
  2. Abrir PR NOVA a partir da main já com a E006 concluída, reaplicando o conteúdo (a branch da PR original é de outro agente: só leitura); deixar a linha do CSV de fora (vai na E041): o trecho de scripts/check-performance-budget.mjs.
  3. Na PR nova, registrar a prova negativa: build local com um marcador removido → `npm run check:performance-budget` reprova (colar a saída na descrição).
  4. CI 'verify' e 'test' verdes na PR nova; merge por squash; fechar a PR original com link para a nova (#28).
- **Escopo — NÃO fazer:** Não commitar na branch da #28; não comparar bytes do V1 com métricas SSR do premium.
- **Arquivos/objetos esperados:** `scripts/check-performance-budget.mjs`.
- **Checklist de conclusão:**
  - [ ] npm run build && npm run check:performance-budget → 'Orçamento aprovado'
  - [ ] rg -c '/auth/v1' scripts/check-performance-budget.mjs → 1
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Execução real com saída anexada (comando ou run)
  - [ ] Inventário atualizado: APV1-26 → resolvido (E026)
- **Evidência a anexar:** link da PR e saída da execução real · **Rollback:** reverter a PR; a próxima execução usa a versão anterior · **Se travar:** regra 11.

### E027 — Teste de conteúdo próprio e canonical das coleções (PR #31)

- **Rastreio:** APV1-28
- **Onda / ordem:** onda 2 · depois de E006 · paralelizável com E026, E028, E029
- **Objetivo de negócio:** cada coleção continua com texto e endereço próprios a cada mudança.
- **Tipo:** teste · **Risco:** R1 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** APV1-28 (backlog de aproveitamento, 28/11): As 6 páginas de coleção já têm introdução própria, canonical por slug e entram no sitemap só com domínio próprio e indexação ligada. Evidência: `src/app/catalogos/[slug]/page.tsx:35`.
- **Escopo — fazer:**
  1. Só leitura: `git fetch origin pull/31/head && git diff origin/main...FETCH_HEAD`.
  2. Abrir PR NOVA a partir da main já com a E006 concluída, reaplicando o conteúdo (a branch da PR original é de outro agente: só leitura); deixar a linha do CSV de fora (vai na E041): o trecho de tests/catalogs.spec.ts.
  3. CI 'verify' e 'test' verdes na PR nova; merge por squash; fechar a PR original com link para a nova (#31).
- **Escopo — NÃO fazer:** Não ligar indexação nem gerar páginas em massa por palavra-chave (D07).
- **Arquivos/objetos esperados:** `tests/catalogs.spec.ts`.
- **Checklist de conclusão:**
  - [ ] npx playwright test tests/catalogs.spec.ts -g 'conteúdo próprio' → 6 casos passam por navegador
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Run na `main` com o teste ou passo novo executado (link)
  - [ ] Inventário: parte de APV1-28 anotada (E027)
- **Evidência a anexar:** link da PR e do run com o teste executado · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E028 — Provar que o evento local de filtro não leva dado pessoal (PR #32)

- **Rastreio:** SF-28, APV1-24, OBS-OBSERV-03
- **Onda / ordem:** onda 2 · depois de E006 · paralelizável com E026, E027, E029
- **Objetivo de negócio:** fica garantido que a medição futura não nasce carregando busca livre nem contato.
- **Tipo:** teste · **Risco:** R1 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** SF-28 (backlog do Super Filtro): Métricas de uso dos filtros com minimização (evento local pronto; coleta depende de privacidade). OBS-OBSERV-03 (OBSERVABILIDADE_E_ALERTAS.md): Evento de descoberta do navegador ligado a algum coletor (ou declarado só local). Relacionados: APV1-24.
- **Escopo — fazer:**
  1. (SF-28) PR só de teste: em tests/storefront.spec.ts, ouvir 'promo:catalog-filter', buscar 'onboarding' e filtrar por ocasião; conferir que detail tem só dimensions, resultCount, durationMs e success e que o JSON não contém o termo buscado.
  2. (SF-28) Atualizar docs/BACKLOG_SUPER_FILTRO.csv (SF-28) e docs/INVENTARIO_PRIVACIDADE_RUNTIME.md citando o teste.
  3. (OBS-OBSERV-03) PR: teste em tests/storefront.spec.ts que escuta `promo:catalog-filter` e confere que `detail` só tem dimensions, resultCount, durationMs e success (a PR #32 aberta cobre só as requisições de rede, não este evento).
  4. Reaproveitar o teste de rede da PR #32 em PR nova a partir da main (a branch original é só leitura), sem a linha do CSV.
- **Escopo — NÃO fazer:** Não ligar nenhum destino de medição (D06 continua valendo).
- **Arquivos/objetos esperados:** `tests/storefront.spec.ts`.
- **Checklist de conclusão:**
  - [ ] grep -c 'promo:catalog-filter' tests/storefront.spec.ts → 1 ou mais
  - [ ] npx playwright test tests/storefront.spec.ts -g "evento de filtro" → passa nos 3 motores
  - [ ] rg -c 'promo:catalog-filter' tests/storefront.spec.ts → ≥1
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Run na `main` com o teste ou passo novo executado (link)
  - [ ] Inventário atualizado: SF-28, APV1-24 → resolvido (E028)
- **Evidência a anexar:** link da PR e do run com o teste executado · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E029 — Busca com sinônimos: reaplicar a PR #22 sobre a main

- **Rastreio:** APV1-04, P-90
- **Onda / ordem:** onda 2 · depois de E006 · paralelizável com E026–E028
- **Objetivo de negócio:** o comprador acha a peça usando as palavras dele.
- **Tipo:** código-servidor · **Risco:** R3 · **Esforço:** M · **Aprovação humana:** sim
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** APV1-04 (backlog de aproveitamento, 28/11): A main já busca por aliases editoriais e sugere 1 correção de digitação explícita, mas: (1) não tem dicionário de sinônimos (está só na PR #22). Evidência: `src/lib/catalog.ts:210-233`. Relacionados: P-90.
- **Escopo — fazer:**
  1. Só leitura: `git fetch origin pull/22/head && git diff origin/main...FETCH_HEAD`.
  2. Abrir PR NOVA a partir da main já com a E006 concluída, reaplicando o conteúdo (a branch da PR original é de outro agente: só leitura); deixar a linha do CSV de fora (vai na E041): src/lib/search-synonyms.mjs, scripts/tests/search-synonyms.test.mjs, trecho de src/lib/catalog.ts, script (…).
- **Escopo — NÃO fazer:** Não commitar na branch da PR #22; não incluir a linha do CSV; não trocar a intenção da busca em silêncio.
- **Arquivos/objetos esperados:** `src/lib/catalog.ts`, `src/lib/search-synonyms.mjs` (novo), `scripts/tests/search-synonyms.test.mjs` (novo).
- **Checklist de conclusão:**
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] npm run test:search-synonyms → passa
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário: parte de APV1-04, P-90 anotada (E029)
- **Evidência a anexar:** PR, deploy e resposta real da rota · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E030 — Busca com sinônimos: não corrigir termo ambíguo e mostrar a expansão usada

- **Rastreio:** APV1-04
- **Onda / ordem:** onda 2 · depois de E029 · paralelizável com nenhuma
- **Objetivo de negócio:** a busca não troca o que o comprador digitou sem avisar.
- **Tipo:** código-front · **Risco:** R1 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** APV1-04 (backlog de aproveitamento, 28/11): A main já busca por aliases editoriais e sugere 1 correção de digitação explícita, mas: (1) não tem dicionário de sinônimos (está só na PR #22). Evidência: `src/lib/catalog.ts:210-233`.
- **Escopo — fazer:**
  1. Na PR nova: em suggestCatalogQuery devolver null quando houver mais de um candidato à distância 1; expor na resposta de queryCatalog a expansão aplicada e mostrá-la junto de .catalog-suggestion; apagar do comentário a regra não implementada ou implementá-la.
  2. Adicionar teste de navegador: buscar 'canecas' ou termo do dicionário mostra peças e o texto da expansão.
  3. CI 'verify' e 'test' verdes na PR nova; merge por squash; fechar a PR original com link para a nova (#22) e fechar #36 como duplicada.
- **Escopo — NÃO fazer:** Não commitar nas branches #22/#36; não copiar o vocabulário do V1 sem revisão; não corrigir a busca sem avisar o usuário.
- **Arquivos/objetos esperados:** ⚠️ confirmar na execução (prováveis: `src/lib/catalog.ts`, `tests/public-api.spec.ts`, `src/components/Storefront.tsx`).
- **Checklist de conclusão:**
  - [ ] node --test com caso novo: suggestCatalogQuery com 2 candidatos empatados → null
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário: parte de APV1-04 anotada (E030)
- **Evidência a anexar:** PR, deploy e captura do comportamento no ar · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E031 — Comparação de peças: reaplicar a PR #20 sobre a main

- **Rastreio:** APV1-10
- **Onda / ordem:** onda 2 · depois de E030 · paralelizável com E044, E045
- **Objetivo de negócio:** o comprador compara até três presentes lado a lado.
- **Tipo:** código-front · **Risco:** R3 · **Esforço:** M · **Aprovação humana:** sim
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** APV1-10 (backlog de aproveitamento, 28/11): Nada na main. A PR #20 entrega o comparador ligado à tela (botão no cartão, bandeja e painel importados em Storefront.tsx), 7 testes de lógica e 3 de navegador, com 'Não (…).
- **Escopo — fazer:**
  1. Só leitura: `git fetch origin pull/20/head && git diff origin/main...FETCH_HEAD`.
  2. Abrir PR NOVA a partir da main já com a E006 concluída, reaplicando o conteúdo (a branch da PR original é de outro agente: só leitura); deixar a linha do CSV de fora (vai na E041): src/lib/product-comparison.mjs, src/components/ComparisonPanel.tsx (…).
- **Escopo — NÃO fazer:** Não commitar na branch da PR #20; não incluir a linha do CSV.
- **Arquivos/objetos esperados:** `src/lib/product-comparison.mjs` (novo), `src/components/ComparisonPanel.tsx` (novo).
- **Checklist de conclusão:**
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] npm run test:product-comparison → 7 testes passam
  - [ ] rg -c 'ComparisonPanel' src/components/Storefront.tsx → ≥ 2
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário: parte de APV1-10 anotada (E031)
- **Evidência a anexar:** PR, deploy e captura do comportamento no ar · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.
