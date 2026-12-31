# Onda 4: Lacunas pequenas de produto, console e testes — E086 a E094

Objetivo: Ajustes de filtro, ficha, console e testes que não dependem de decisão grande. Leia antes as [regras globais](../PLANO_200_ETAPAS.md#4-regras-globais-de-execução); as decisões DPnn estão em [DECISOES_PENDENTES.md](../DECISOES_PENDENTES.md).

### E086 — Preencher a embalagem das oito peças pelo console

- **Rastreio:** P-95
- **Onda / ordem:** onda 4 · depois de E016 · paralelizável com nenhuma
- **Objetivo de negócio:** a ficha deixa de mostrar "A confirmar" na embalagem das oito peças.
- **Tipo:** coleta-evidência · **Risco:** R1 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** DP14, DP16
- **Contexto mínimo:** P-95 (critério 95 do plano de 23/09): O achado de 23/09 ('sem quadro técnico') está superado: a ficha mostra material, medidas, peso e embalagem desde a PR #9. Sobra: embalagem 'A confirmar' nos 8. Evidência: `src/app/produtos/[slug]/page.tsx:157-196`.
- **Escopo — fazer:**
  1. Coleta com o dono: embalagem e lista de itens inclusos dos 8 SKUs (4 são kits).
  2. Operação pelo console /operacoes (pessoa nomeada em P-50): preencher 'embalagem' dos 8; antes, confirmar que a réplica não sobrescreve o campo (ver INT-02).
- **Escopo — NÃO fazer:** Não preencher embalagem, capacidade ou itens por dedução da foto. Migration só em PR separada, com volta.
- **Arquivos/objetos esperados:** ⚠️ confirmar na execução (prováveis: `src/app/produtos/[slug]/page.tsx`, `src/lib/products.json`, `docs/GOVERNANCA_EDITORIAL_E_CURADORIA.md`).
- **Checklist de conclusão:**
  - [ ] `rg -c 'A confirmar' src/app/produtos/\[slug\]/page.tsx` → 1 (constante mantida)
  - [ ] banco premium (só leitura): `select count(*) from premium_catalog_items where packaging is null` → 0
  - [ ] `npm run check:editorial` → válido
  - [ ] Registro arquivado no caminho indicado, sem dado pessoal, e PR mergeada
  - [ ] Inventário atualizado: P-95 → resolvido (E086)
- **Evidência a anexar:** arquivo de registro sem dado pessoal e link da PR · **Rollback:** reverter a PR do registro · **Se travar:** regra 11.

### E087 — Medir de novo o tempo de carregamento no celular (cinco rodadas)

- **Rastreio:** OBS-PERF-01
- **Onda / ordem:** onda 4 · depois de E007 · paralelizável com nenhuma
- **Objetivo de negócio:** sabe-se se a meta de velocidade está sendo cumprida depois das mudanças de novembro.
- **Tipo:** verificação · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-PERF-01 (ORCAMENTO_DESEMPENHO.md): A meta não foi atingida: mediana de 2,612 s em 22/09 (2,259 a 3,121 s). Não houve otimização nem nova medição desde então, e a home e a ficha mudaram em novembro. Evidência: `docs/audit/lighthouse-mobile-2026-09-22-run1.json`.
- **Escopo — fazer:**
  1. Medição: 5 rodadas com o método de docs/audit/2026-09-22-lighthouse-repeat.md sobre o build da main de hoje; registrar em docs/audit/<AAAA-MM-DD>-lighthouse.md com os JSONs.
- **Escopo — NÃO fazer:** Não corrigir nada nesta etapa; só ler e registrar.
- **Arquivos/objetos esperados:** `docs/audit/2026-09-22-lighthouse-repeat.md`, `docs/audit/<data>-lighthouse.md` (novo).
- **Checklist de conclusão:**
  - [ ] `ls docs/audit/*-lighthouse-repeat.md` → arquivo novo com 5 rodadas e a mediana
  - [ ] Resultado registrado em `EXECUCAO.md` + decisão de fluxo (seguir / reabrir a etapa de origem)
  - [ ] Inventário: parte de OBS-PERF-01 anotada (E087)
- **Evidência a anexar:** saída das leituras, com data · **Rollback:** não se aplica (só leitura) · **Se travar:** regra 11.

### E088 — Otimizar o elemento principal da home e medir de novo

- **Rastreio:** OBS-PERF-01
- **Onda / ordem:** onda 4 · depois de E087 · paralelizável com E082–E084
- **Objetivo de negócio:** a home abre dentro da meta no celular.
- **Tipo:** código-front · **Risco:** R1 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-PERF-01 (ORCAMENTO_DESEMPENHO.md): A meta não foi atingida: mediana de 2,612 s em 22/09 (2,259 a 3,121 s). Não houve otimização nem nova medição desde então, e a home e a ficha mudaram em novembro. Evidência: `docs/audit/lighthouse-mobile-2026-09-22-run1.json`.
- **Escopo — fazer:**
  1. PR: otimizar o elemento de LCP apontado pelo relatório (imagem conceitual do hero em src/components/Storefront.tsx: tamanho servido para ~412 px, prioridade de carga e formato), sem trocar a fotografia.
  2. Repetir as 5 rodadas e registrar a mediana no mesmo documento; atualizar docs/ORCAMENTO_DESEMPENHO.md:15.
- **Escopo — NÃO fazer:** Não apresentar o resultado como p75 de usuários; não trocar a fotografia do hero sem refazer a amostragem de contraste.
- **Arquivos/objetos esperados:** `src/components/Storefront.tsx`.
- **Checklist de conclusão:**
  - [ ] ls docs/audit/*-lighthouse.md → 1 arquivo com 5 rodadas antes e 5 depois; mediana depois ≤ 2.500 ms
  - [ ] npm run check:performance-budget → passa
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário atualizado: OBS-PERF-01 → resolvido (E088)
- **Evidência a anexar:** PR, deploy e captura do comportamento no ar · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E089 — Medir os filtros com volume sintético e fixar o limite

- **Rastreio:** SF-27
- **Onda / ordem:** onda 4 · depois de E006 · paralelizável com E084, E085, E090
- **Objetivo de negócio:** sabe-se até quantas peças o filtro atual aguenta antes de expandir a curadoria.
- **Tipo:** script · **Risco:** R1 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** SF-27 (backlog do Super Filtro): Funciona para 8 peças. Nunca foi medido com volume: o servidor lê a vitrine inteira (páginas de 500, até 10.000) e calcula resultado e facetas em memória a cada consulta. Evidência: `src/lib/site-database.ts:210-211`.
- **Escopo — fazer:**
  1. PR: script scripts/measure-catalog-volume.mjs que carrega src/lib/catalog.ts como os testes fazem (scripts/tests/catalog-library.test.mjs:7-26) e mede queryCatalog com 500, 2.000 e 10.000 peças sintéticas: duração p50/p95 e bytes do JSON de uma página.
  2. Registrar o resultado em docs/audit/<data>-volume-filtros.md e fixar o limiar (ex.: p95 acima de 300 ms com 10.000 peças) em docs/ORCAMENTO_DESEMPENHO.md.
- **Escopo — NÃO fazer:** Não medir contra o banco de produção nem contra a origem; não mudar a consulta neste item.
- **Arquivos/objetos esperados:** `src/lib/catalog.ts`, `scripts/tests/catalog-library.test.mjs`, `scripts/measure-catalog-volume.mjs` (novo), `docs/audit/<data>-volume-filtros.md` (novo).
- **Checklist de conclusão:**
  - [ ] node scripts/measure-catalog-volume.mjs → imprime 3 linhas (500, 2000, 10000) com p95 em ms e bytes
  - [ ] docs/audit/*-volume-filtros.md existe com data, commit e os 3 resultados
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Execução real com saída anexada (comando ou run)
  - [ ] Inventário atualizado: SF-27 → resolvido (E089)
- **Evidência a anexar:** link da PR e saída da execução real · **Rollback:** reverter a PR; a próxima execução usa a versão anterior · **Se travar:** regra 11.

### E090 — Busca e paginação na lista de pedidos do console

- **Rastreio:** OBS-CONSOLE-05
- **Onda / ordem:** onda 4 · depois de E006 · paralelizável com E084, E085, E089
- **Objetivo de negócio:** o atendimento acha um pedido pelo protocolo quando houver mais de duzentos.
- **Tipo:** código-front · **Risco:** R1 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-CONSOLE-05 (CONSOLE_DE_OPERACAO.md): Limite fixo de 200 linhas sem filtro, busca por protocolo ou página seguinte. Irrelevante enquanto a entrega está desligada (0 leads em 26/11, segundo o documento). Evidência: `src/lib/operations-console.ts:307`.
- **Escopo — fazer:**
  1. PR: busca por protocolo/e-mail e paginação (range) em readConsoleBriefings (src/lib/operations-console.ts) e na aba Leads (src/components/OperationsConsole.tsx), com teste em scripts/tests/console-operations.test.mjs e tests/console.spec.ts.
- **Escopo — NÃO fazer:** Não exportar contatos em massa; não registrar e-mail em log.
- **Arquivos/objetos esperados:** `src/lib/operations-console.ts`, `src/components/OperationsConsole.tsx`, `scripts/tests/console-operations.test.mjs`, `tests/console.spec.ts`.
- **Checklist de conclusão:**
  - [ ] npx playwright test tests/console.spec.ts -g "leads" → passa, incluindo busca por protocolo
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário atualizado: OBS-CONSOLE-05 → resolvido (E090)
- **Evidência a anexar:** PR, deploy e captura do comportamento no ar · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E091 — Subir o serviço REST local no workflow de banco

- **Rastreio:** OBS-CONSOLE-07
- **Onda / ordem:** onda 4 · depois de E006 · paralelizável com E094, E098, E099
- **Objetivo de negócio:** as ações do console podem ser testadas contra um banco de verdade sem tocar produção.
- **Tipo:** workflow-CI · **Risco:** R3 · **Esforço:** P · **Aprovação humana:** sim
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-CONSOLE-07 (CONSOLE_DE_OPERACAO.md): O e2e do console simula as respostas da API; o efeito no Postgres (409 de concorrência, liberação de limite, reenfileirar lead) foi conferido à mão em produção em 26/11 e não se (…). Evidência: `tests/console.spec.ts`.
- **Escopo — fazer:**
  1. PR de preparação (workflow): em .github/workflows/database.yml, subir também o PostgREST local e expor URL/chave locais só para o job.
- **Escopo — NÃO fazer:** Não rodar teste com escrita contra o banco premium de produção nem contra a origem.
- **Arquivos/objetos esperados:** `.github/workflows/database.yml`.
- **Checklist de conclusão:**
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] `git diff --stat` da PR mostra só os arquivos desta etapa
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Run na `main` com o teste ou passo novo executado (link)
  - [ ] Inventário: parte de OBS-CONSOLE-07 anotada (E091)
- **Evidência a anexar:** link da PR e do run com o passo novo · **Rollback:** reverter a PR do workflow · **Se travar:** regra 11.

### E092 — Teste de integração das ações do console contra o banco local

- **Rastreio:** OBS-CONSOLE-07
- **Onda / ordem:** onda 4 · depois de E091 · paralelizável com E093, E094, E098
- **Objetivo de negócio:** publicar, retirar e liberar limite deixam de depender de conferência manual.
- **Tipo:** teste · **Risco:** R1 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-CONSOLE-07 (CONSOLE_DE_OPERACAO.md): O e2e do console simula as respostas da API; o efeito no Postgres (409 de concorrência, liberação de limite, reenfileirar lead) foi conferido à mão em produção em 26/11 e não se (…). Evidência: `tests/console.spec.ts`.
- **Escopo — fazer:**
  1. PR: teste de integração (node --test) que roda saveTechnicalSheet, publicação, reenfileirar e liberar limite contra o banco local, com fixtures criadas e removidas no próprio teste.
  2. Atualizar docs/CONSOLE_DE_OPERACAO.md:167-177 dizendo o que passou a ser automático.
- **Escopo — NÃO fazer:** Não rodar teste com escrita contra o banco premium de produção nem contra a origem.
- **Arquivos/objetos esperados:** `docs/CONSOLE_DE_OPERACAO.md`.
- **Checklist de conclusão:**
  - [ ] execução do workflow 'Isolated database contracts' verde com o passo novo de integração do console
  - [ ] supabase test db --local → 120 contratos passam (valor de hoje pela soma dos plan(): 33+11+37+39)
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Run na `main` com o teste ou passo novo executado (link)
  - [ ] Inventário atualizado: OBS-CONSOLE-07 → resolvido (E092)
- **Evidência a anexar:** link da PR e do run com o teste executado · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E093 — Gerar os tipos do banco e conferi-los na verificação automática

- **Rastreio:** APV1-23
- **Onda / ordem:** onda 4 · depois de E006 · paralelizável com E092, E098, E099
- **Objetivo de negócio:** mudança no banco que quebra o site é pega antes de entrar.
- **Tipo:** workflow-CI · **Risco:** R3 · **Esforço:** M · **Aprovação humana:** sim
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** APV1-23 (backlog de aproveitamento, 28/11): Reconstrução do zero, 120 asserções pgTAP, simulação concorrente e lint já rodam no CI sem tocar banco real. Evidência: `.github/workflows/database.yml:28-37`.
- **Escopo — fazer:**
  1. PR de CI: passo em .github/workflows/database.yml que gera os tipos do banco local (supabase gen types) e falha se diferirem do arquivo versionado em src/lib/.
- **Escopo — NÃO fazer:** Não conectar o CI ao banco real; não mexer no banco de origem (somente leitura).
- **Arquivos/objetos esperados:** `.github/workflows/database.yml`.
- **Checklist de conclusão:**
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] `git diff --stat` da PR mostra só os arquivos desta etapa
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Run na `main` com o teste ou passo novo executado (link)
  - [ ] Inventário: parte de APV1-23 anotada (E093)
- **Evidência a anexar:** link da PR e do run com o passo novo · **Rollback:** reverter a PR do workflow · **Se travar:** regra 11.

### E094 — Código passa a usar os tipos gerados do banco

- **Rastreio:** APV1-23
- **Onda / ordem:** onda 4 · depois de E093 · paralelizável com E091, E092, E099
- **Objetivo de negócio:** o site e o banco deixam de divergir em silêncio.
- **Tipo:** código-servidor · **Risco:** R1 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** APV1-23 (backlog de aproveitamento, 28/11): Reconstrução do zero, 120 asserções pgTAP, simulação concorrente e lint já rodam no CI sem tocar banco real. Evidência: `.github/workflows/database.yml:28-37`.
- **Escopo — fazer:**
  1. PR de código: src/lib/site-database.ts e src/lib/operations-console.ts passam a usar os tipos gerados.
- **Escopo — NÃO fazer:** Não conectar o CI ao banco real; não mexer no banco de origem (somente leitura).
- **Arquivos/objetos esperados:** `src/lib/site-database.ts`, `src/lib/operations-console.ts`.
- **Checklist de conclusão:**
  - [ ] Run verde do workflow 'Isolated database contracts' com o passo novo
  - [ ] Alterar uma coluna só na migration local e rodar o passo → falha (prova negativa registrada na PR)
  - [ ] ls supabase/migrations / wc -l → 16
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário atualizado: APV1-23 → resolvido (E094)
- **Evidência a anexar:** PR, deploy e resposta real da rota · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.
