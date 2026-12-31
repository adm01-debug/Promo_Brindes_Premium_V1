# Onda 2: Aterrissar o que já está pronto — E039 a E046

Objetivo: As funções paradas em PR desde novembro chegam ao site, uma por vez. Leia antes as [regras globais](../PLANO_200_ETAPAS.md#4-regras-globais-de-execução); as decisões DPnn estão em [DECISOES_PENDENTES.md](../DECISOES_PENDENTES.md).

### E039 — Primeiro resultado mais perto no celular, com a decisão sobre a foto (PR #27)

- **Rastreio:** APV1-27
- **Onda / ordem:** onda 2 · depois de E038 · paralelizável com E035, E040, E041
- **Objetivo de negócio:** no celular o comprador vê produto sem rolar várias telas.
- **Tipo:** código-front · **Risco:** R1 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** DP10
- **Contexto mínimo:** APV1-27 (backlog de aproveitamento, 28/11): Nada na main. A PR #27 liga à tela a classe hero-compact, a contagem 'N peças' junto da grade e 1 teste em 360 px. Evidência: `src/components/Storefront.tsx:900`.
- **Escopo — fazer:**
  1. Só leitura: `git fetch origin pull/27/head && git diff origin/main...FETCH_HEAD`.
  2. Abrir PR NOVA a partir da main já com a E006 concluída, reaplicando o conteúdo (a branch da PR original é de outro agente: só leitura); deixar a linha do CSV de fora (vai na E041): contagem .catalog-count e ajuste do topo em Storefront.tsx e src/app/globals.css, com cada regra de CSS uma única vez.
  3. Na PR nova: aplicar a decisão do dono sobre a foto; trocar o limite do teste para o primeiro cartão dentro de 2 alturas de tela com fonte padrão e incluir caso com zoom de texto de 200% sem corte.
  4. CI 'verify' e 'test' verdes na PR nova; merge por squash; fechar a PR original com link para a nova (#27).
- **Escopo — NÃO fazer:** Não commitar na branch da #27; não fixar altura que corte conteúdo com fonte ampliada.
- **Arquivos/objetos esperados:** `src/components/Storefront.tsx`, `src/app/globals.css`.
- **Checklist de conclusão:**
  - [ ] rg -c '^\.catalog-count \{' src/app/globals.css → 1
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário: parte de APV1-27 anotada (E039)
- **Evidência a anexar:** PR, deploy e captura do comportamento no ar · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E040 — Verificador de governança do backlog, corrigido (PR #24)

- **Rastreio:** APV1-29
- **Onda / ordem:** onda 2 · depois de E038 · paralelizável com E034, E036, E039
- **Objetivo de negócio:** o backlog deixa de marcar como feito o que só tem arquivo criado.
- **Tipo:** script · **Risco:** R3 · **Esforço:** M · **Aprovação humana:** sim
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** APV1-29 (backlog de aproveitamento, 28/11): A main confere o plano e os gates (check:plan, check:governance, check:editorial) mas nada confere o backlog APV1: por isso 2 linhas do CSV estão vencidas hoje (OBS-DOC-03). Evidência: `.github/workflows/quality.yml:33-43`.
- **Escopo — fazer:**
  1. Só leitura: `git fetch origin pull/24/head && git diff origin/main...FETCH_HEAD`.
  2. Aterrissar por último (ver OBS-PRS-01): abrir PR NOVA a partir da main já com as outras entregas, reaplicando scripts/check-backlog-governance.mjs, o script check:backlog e o passo em .github/workflows/quality.yml.
  3. Na PR nova: manter `origem` como está e criar a coluna `evidencia` (código + teste no repositório); 'implementado' exige ao menos 1 caminho de teste existente (tests/, scripts/tests/ ou supabase/tests/); usar ou remover OWNERS; falhar em linha com número de colunas diferente do cabeçalho.
- **Escopo — NÃO fazer:** Não commitar na branch da PR #24; não reescrever a coluna origem.
- **Arquivos/objetos esperados:** `.github/workflows/quality.yml`, `scripts/check-backlog-governance.mjs` (novo).
- **Checklist de conclusão:**
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] npm run check:backlog → 'OK: 32 itens'
  - [ ] Prova negativa na descrição da PR: marcar um item 'implementado' sem teste → check:backlog reprova
  - [ ] rg -c 'check:backlog' .github/workflows/quality.yml → 1
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Execução real com saída anexada (comando ou run)
  - [ ] Inventário: parte de APV1-29 anotada (E040)
- **Evidência a anexar:** link da PR e saída da execução real · **Rollback:** reverter a PR; a próxima execução usa a versão anterior · **Se travar:** regra 11.

### E041 — Atualizar de uma vez o status das 32 linhas do backlog de aproveitamento

- **Rastreio:** APV1-29, APV1-05, OBS-DOC-03, APV1-28, APV1-23, APV1-02
- **Onda / ordem:** onda 2 · depois de E040 · paralelizável com E034, E039, E044
- **Objetivo de negócio:** o backlog passa a dizer o que de fato está pronto.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** APV1-29 (backlog de aproveitamento, 28/11): Governança de documentação: requisito ligado a código, teste, status e dono; divergência gera ação. APV1-05 (backlog de aproveitamento, 28/11): Facetas comerciais na URL (material, acabamento, embalagem, ocasião só quando cadastrados). OBS-DOC-03 (backlog de aproveitamento, 28/11): CSV diz que as 8 fichas aguardam aprovação editorial, mas estão aprovadas desde 25/11. Relacionados: APV1-28, APV1-23, APV1-02.
- **Escopo — fazer:**
  1. (APV1-29) No mesmo PR: atualizar de uma vez o status das 32 linhas conforme este inventário e alinhar docs/audit/comparativo-v1-20260922/README.md (ver OBS-DOC-02).
  2. (APV1-29) CI verde, merge por squash, fechar #24 e #35 com link.
  3. (APV1-05) PR de documentação (na E041, ver OBS-PRS-01): linha APV1-05 do CSV com status 'parcial — URL, Voltar e limpeza prontos; facetas de material/embalagem dependem de dado cadastrado (D08)', entre aspas.
  4. (APV1-05) Fechar a PR #29 com link para o PR de status.
  5. (OBS-DOC-03) Incluir os dois textos corretos na E041 do CSV (ver OBS-PRS-01 e APV1-29), entre aspas.
  6. (APV1-28) No PR final de status: linha APV1-28 do CSV como 'parcial — coleções com conteúdo próprio e canonical provados; guias e indexação dependem de D07'.
  7. (APV1-23) PR de documentação: trocar no CSV 'falta cobertura operacional completa' pela lista do que falta (tipos gerados; conferência de migrations aplicadas).
- **Escopo — NÃO fazer:** Não commitar nas branches #24/#35; não apagar a coluna de origem do V1; não mergear antes das outras PRs.
- **Arquivos/objetos esperados:** `docs/audit/comparativo-v1-20260922/README.md`.
- **Checklist de conclusão:**
  - [ ] npm run check:backlog → 'OK: 32 itens'
  - [ ] Prova negativa na descrição da PR: marcar um item 'implementado' sem teste → check:backlog reprova
  - [ ] python3 -I -c "import csv;print({len(r) for r in csv.reader(open('docs/BACKLOG_APROVEITAMENTO_V1.csv',encoding='utf-8'))})" → {12}
  - [ ] rg -c '^APV1-05.*parcial' docs/BACKLOG_APROVEITAMENTO_V1.csv → 1
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário atualizado: APV1-28, APV1-29, APV1-05, OBS-DOC-03 → resolvido (E041)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E042 — Fechar as PRs originais já reaplicadas, com o link da PR nova

- **Rastreio:** OBS-PRS-01
- **Onda / ordem:** onda 2 · depois de E041 · paralelizável com nenhuma
- **Objetivo de negócio:** a fila de PRs mostra só o que ainda está em andamento.
- **Tipo:** operação-GitHub · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** sim
- **Decisão pendente:** DP06
- **Contexto mínimo:** OBS-PRS-01 (conferência de 31/12): 16 PRs com código pronto e nunca mergeado, todas com a CI vermelha (OBS-CI-01) e com base antiga. Par a par, 37 dos 78 pares entre #20-#32 conflitam. Evidência: `tests/storefront.spec.ts`.
- **Escopo — fazer:**
  1. Fechar #20 a #29, #31 e #32 com link para a PR nova de cada uma; fechar #34, #35 e #36 como duplicadas, com o motivo acima no comentário (ação do dono ou autorizada por ele).
- **Escopo — NÃO fazer:** Não apagar branch de outro agente; não fechar a PR #37 (é de outro trabalho; decisão do dono em DP06).
- **Arquivos/objetos esperados:** PRs citadas (nenhum arquivo).
- **Checklist de conclusão:**
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] PRs #20 a #32 fechadas com comentário e link da PR nova correspondente
  - [ ] Lista final registrada em EXECUCAO.md
  - [ ] Estado final de cada PR conferido no GitHub
  - [ ] Inventário atualizado: OBS-PRS-01 → resolvido (E042)
- **Evidência a anexar:** link das PRs com o estado final · **Rollback:** reabrir a PR fechada · **Se travar:** regra 11.

### E043 — Corrigir o registro das evidências comparativas (backlog.json × CSV)

- **Rastreio:** OBS-DOC-02
- **Onda / ordem:** onda 2 · depois de E041 · paralelizável com E045
- **Objetivo de negócio:** quem lê as evidências não toma um arquivo antigo como fonte.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-DOC-02 (README.md): O README afirma que 'backlog.json é a fonte do CSV' e que só APV1-01, 02 e 23 foram atualizados; o manifest registra csvMatchesJson: true. Evidência: `docs/audit/comparativo-v1-20260922/README.md:52`.
- **Escopo — fazer:**
  1. PR só de documentação: corrigir a frase do README, atualizar em manifest.json o sha256 de README.md e registrar a data de validade de csvMatchesJson; não alterar backlog.json (o hash dele deve continuar igual).
- **Escopo — NÃO fazer:** Não regenerar o CSV a partir do backlog.json; não editar os logs e capturas de 22/09.
- **Arquivos/objetos esperados:** `README.md`, `docs/audit/comparativo-v1-20260922/backlog.json`.
- **Checklist de conclusão:**
  - [ ] sha256sum docs/audit/comparativo-v1-20260922/README.md → igual a manifest.json files['README.md']
  - [ ] sha256sum docs/audit/comparativo-v1-20260922/backlog.json → c8ae8c41… (inalterado, igual ao manifest)
  - [ ] rg -c 'é a fonte do CSV' docs/audit/comparativo-v1-20260922/README.md → 0
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário atualizado: OBS-DOC-02 → resolvido (E043)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E044 — Conjunto de consultas reais e teste de relevância da busca

- **Rastreio:** P-90, APV1-04
- **Onda / ordem:** onda 2 · depois de E030 · paralelizável com E031, E033, E041
- **Objetivo de negócio:** a qualidade da busca passa a ser medida com as palavras que os clientes usam.
- **Tipo:** coleta-evidência · **Risco:** R1 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** DP17
- **Contexto mínimo:** P-90 (critério 90 do plano de 23/09): Testar a relevância da busca com consultas reais, abreviações e sinônimos do comercial. APV1-04 (backlog de aproveitamento, 28/11): Busca com sinônimos premium e correção que não muda a intenção em silêncio.
- **Escopo — fazer:**
  1. (P-90) Coleta com o dono: 30 consultas reais com o SKU esperado em primeiro lugar.
  2. (P-90) PR de teste: docs/pesquisa/consultas-referencia.json e scripts/tests/search-relevance.test.mjs que calcula o acerto no primeiro resultado e falha abaixo do piso combinado.
  3. (APV1-04) Coleta de evidência com o responsável comercial: lista de 20 termos reais de compradores e o resultado esperado de cada um, salva em docs/audit/ como amostra de relevância.
- **Escopo — NÃO fazer:** Não inventar consultas nem sinônimos de atributo técnico não cadastrado. Não fazer push na branch da PR #22 (é de outro agente).
- **Arquivos/objetos esperados:** `docs/pesquisa/consultas-referencia.json` (novo), `scripts/tests/search-relevance.test.mjs` (novo).
- **Checklist de conclusão:**
  - [ ] `test -f src/lib/search-synonyms.mjs` → existe na main
  - [ ] `node --test scripts/tests/search-relevance.test.mjs` → passa
  - [ ] npm run test:search-synonyms → passa
  - [ ] npm run test:catalog-boundary → passa
  - [ ] Registro arquivado no caminho indicado, sem dado pessoal, e PR mergeada
  - [ ] Inventário atualizado: APV1-04, P-90 → resolvido (E044)
- **Evidência a anexar:** arquivo de registro sem dado pessoal e link da PR · **Rollback:** reverter a PR do registro · **Se travar:** regra 11.

### E045 — Teste da busca com mais de uma palavra

- **Rastreio:** SF-15
- **Onda / ordem:** onda 2 · depois de E006 · paralelizável com E031, E033, E043
- **Objetivo de negócio:** a regra "todas as palavras" fica protegida contra regressão.
- **Tipo:** teste · **Risco:** R1 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** SF-15 (backlog do Super Filtro): Código pronto. Falta teste da busca com mais de uma palavra na main: SKU, acento e alias têm teste; a regra 'todas as palavras' não. Evidência: `src/lib/catalog.ts:241-250`.
- **Escopo — fazer:**
  1. PR só de teste: em tests/public-api.spec.ts, GET /api/catalog?q=caderno%20pet → total 1 (SKU 93586) e GET /api/catalog?q=caderno%20garrafa → total 0.
- **Escopo — NÃO fazer:** Não mexer na regra de busca neste item; sinônimos são da PR #22 (APV1-04).
- **Arquivos/objetos esperados:** `tests/public-api.spec.ts`.
- **Checklist de conclusão:**
  - [ ] npx playwright test tests/public-api.spec.ts -g "busca usa aliases" → passa com os 2 casos novos
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Run na `main` com o teste ou passo novo executado (link)
  - [ ] Inventário atualizado: SF-15 → resolvido (E045)
- **Evidência a anexar:** link da PR e do run com o teste executado · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E046 — Verificação da onda 2: o que estava pronto está no ar

- **Rastreio:** OBS-PRS-01, APV1-29
- **Onda / ordem:** onda 2 · depois de E041 · paralelizável com nenhuma
- **Objetivo de negócio:** o dono vê na prévia as funções que estavam paradas em PR.
- **Tipo:** verificação · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** os IDs e as evidências estão nas etapas desta onda.
- **Escopo — fazer:**
  1. Conferir: nenhuma PR de implementação aberta e deployment da Vercel do último commit da main concluído.
  2. Abrir a prévia publicada e conferir por request ou teste: comparação, apresentação, curadoria guiada, rascunho e papéis da seleção respondem como os testes descrevem.
- **Escopo — NÃO fazer:** Não corrigir o que reprovar: reabrir a etapa de origem.
- **Arquivos/objetos esperados:** `docs/plano-execucao-2026-12-25/EXECUCAO.md`.
- **Checklist de conclusão:**
  - [ ] Nenhuma PR de implementação anterior a este plano aberta (lista registrada)
  - [ ] `npm run check:backlog` (ou o script criado na E040) → passa
  - [ ] Deployment de produção do último commit concluído
  - [ ] Resultado registrado em `EXECUCAO.md` + decisão de fluxo (seguir / reabrir a etapa de origem)
- **Evidência a anexar:** saída das leituras, com data · **Rollback:** não se aplica (só leitura) · **Se travar:** regra 11.
