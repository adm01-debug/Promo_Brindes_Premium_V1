# Onda 2: Aterrissar o que já está pronto — E032 a E038

Objetivo: As funções paradas em PR desde novembro chegam ao site, uma por vez. Leia antes as [regras globais](../PLANO_200_ETAPAS.md#4-regras-globais-de-execução); as decisões DPnn estão em [DECISOES_PENDENTES.md](../DECISOES_PENDENTES.md).

### E032 — Comparação de peças: revalidar peça retirada e caber no celular

- **Rastreio:** APV1-10
- **Onda / ordem:** onda 2 · depois de E031 · paralelizável com nenhuma
- **Objetivo de negócio:** a comparação não mostra peça que já saiu do ar.
- **Tipo:** código-front · **Risco:** R1 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** APV1-10 (backlog de aproveitamento, 28/11): Nada na main. A PR #20 entrega o comparador ligado à tela (botão no cartão, bandeja e painel importados em Storefront.tsx), 7 testes de lógica e 3 de navegador, com 'Não (…).
- **Escopo — fazer:**
  1. Na PR nova: ao abrir o painel, reconsultar /api/catalog?ids=... das peças comparadas e marcar como indisponível a que não voltar.
  2. Adicionar teste de navegador em 390 px (tabela rola, sem overflow da página) e teste da peça retirada depois de entrar na comparação.
  3. CI 'verify' e 'test' verdes na PR nova; merge por squash; fechar a PR original com link para a nova (#20).
- **Escopo — NÃO fazer:** Não commitar na branch da #20; não mostrar preço, estoque ou prazo na comparação (D03).
- **Arquivos/objetos esperados:** ⚠️ confirmar na execução (prováveis: `src/components/Storefront.tsx`).
- **Checklist de conclusão:**
  - [ ] npm run test:product-comparison → 7 testes passam
  - [ ] npx playwright test tests/storefront.spec.ts -g 'comparação' → passa nos 3 navegadores
  - [ ] rg -c 'ComparisonPanel' src/components/Storefront.tsx → ≥ 2
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário atualizado: APV1-10 → resolvido (E032)
- **Evidência a anexar:** PR, deploy e captura do comportamento no ar · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E033 — Apresentação imprimível da seleção com fotos que abrem do arquivo (PR #21)

- **Rastreio:** APV1-12
- **Onda / ordem:** onda 2 · depois de E032 · paralelizável com E044, E045
- **Objetivo de negócio:** o comprador leva para a diretoria um documento com as fotos das peças.
- **Tipo:** código-front · **Risco:** R3 · **Esforço:** M · **Aprovação humana:** sim
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** APV1-12 (backlog de aproveitamento, 28/11): Nada na main. A PR #21 entrega o botão 'Gerar apresentação para imprimir' ligado à tela (dentro de Minha seleção), 6 testes de lógica e 1 de navegador, sem preço e com texto (…).
- **Escopo — fazer:**
  1. Só leitura: `git fetch origin pull/21/head && git diff origin/main...FETCH_HEAD`.
  2. Abrir PR NOVA a partir da main já com a E006 concluída, reaplicando o conteúdo (a branch da PR original é de outro agente: só leitura); deixar a linha do CSV de fora (vai na E041): src/lib/presentation.mjs, scripts/tests/presentation.test.mjs, trecho de Storefront.tsx, script (…).
  3. Na PR nova: embutir cada foto como data URI (ler a imagem no navegador antes de gerar) ou trocar o download por uma página /apresentacao que chama window.print; atualizar src/app/privacidade/page.tsx e docs/INVENTARIO_PRIVACIDADE_RUNTIME.md dizendo o que vai no arquivo.
  4. Teste de navegador: abrir o arquivo gerado por file:// e conferir naturalWidth > 0 de cada imagem.
  5. CI 'verify' e 'test' verdes na PR nova; merge por squash; fechar a PR original com link para a nova (#21).
- **Escopo — NÃO fazer:** Não commitar na branch da PR #21; sem preço; sem dado de contato no arquivo.
- **Arquivos/objetos esperados:** `src/components/Storefront.tsx`, `src/app/privacidade/page.tsx`, `src/lib/presentation.mjs` (novo), `scripts/tests/presentation.test.mjs` (novo).
- **Checklist de conclusão:**
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] npm run test:presentation → passa
  - [ ] npx playwright test tests/storefront.spec.ts -g 'apresentação imprimível' → passa nos 3 navegadores
  - [ ] rg -c 'src=\"/images/' no HTML gerado pelo teste → 0
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário atualizado: APV1-12 → resolvido (E033)
- **Evidência a anexar:** PR, deploy e captura do comportamento no ar · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E034 — Opção principal e alternativa no briefing, com o padrão decidido (PR #26)

- **Rastreio:** APV1-13
- **Onda / ordem:** onda 2 · depois de E033 · paralelizável com E037, E040, E041
- **Objetivo de negócio:** alternativa deixa de ser somada como compra.
- **Tipo:** código-front · **Risco:** R3 · **Esforço:** M · **Aprovação humana:** sim
- **Decisão pendente:** DP08
- **Contexto mínimo:** APV1-13 (backlog de aproveitamento, 28/11): Nada na main. A PR #26 entrega o papel por peça (principal, alternativa, adicional) ligado à tela, o resumo 'não somam' e o briefing baixado em grupos, com 8 testes de lógica e 1 (…).
- **Escopo — fazer:**
  1. Só leitura: `git fetch origin pull/26/head && git diff origin/main...FETCH_HEAD`.
  2. Abrir PR NOVA a partir da main já com a E006 concluída, reaplicando o conteúdo (a branch da PR original é de outro agente: só leitura); deixar a linha do CSV de fora (vai na E041): src/lib/decision-groups.mjs, scripts/tests/decision-groups.test.mjs, trecho de Storefront.tsx, CSS .role-* (…).
  3. Na PR nova: aplicar o padrão decidido pelo dono; remover unitPrice/R$ de decision-groups.mjs; guardar o papel junto da seleção em serializeSelection (src/lib/catalog.ts).
  4. CI 'verify' e 'test' verdes na PR nova; merge por squash; fechar a PR original com link para a nova (#26) e fechar #34 como duplicada.
- **Escopo — NÃO fazer:** Não commitar na branch da PR #26; não exibir preço unitário.
- **Arquivos/objetos esperados:** `src/components/Storefront.tsx`, `src/lib/catalog.ts`, `src/lib/decision-groups.mjs` (novo), `scripts/tests/decision-groups.test.mjs` (novo).
- **Checklist de conclusão:**
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] npm run test:decision-groups → passa
  - [ ] rg -c 'unitPrice/R\$' src/lib/decision-groups.mjs → 0
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário: parte de APV1-13 anotada (E034)
- **Evidência a anexar:** PR, deploy e captura do comportamento no ar · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E035 — Levar o papel da peça (principal ou alternativa) ao contrato do briefing

- **Rastreio:** APV1-13
- **Onda / ordem:** onda 2 · depois de E034 · paralelizável com E036, E037, E039
- **Objetivo de negócio:** o comercial recebe a relação entre as peças sem reler texto livre.
- **Tipo:** código-servidor · **Risco:** R2 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** DP08
- **Contexto mínimo:** APV1-13 (backlog de aproveitamento, 28/11): Nada na main. A PR #26 entrega o papel por peça (principal, alternativa, adicional) ligado à tela, o resumo 'não somam' e o briefing baixado em grupos, com 8 testes de lógica e 1 (…).
- **Escopo — fazer:**
  1. PR de contrato: campo opcional `role` em BriefingItem (src/lib/briefing.ts), em toCommercialPayload e em docs/CONTRATO_BRIEFING_V1.md, com nova BRIEFING_CONTRACT_VERSION e cenário em scripts/audit-plan-scenarios.mjs (papel diferente com a mesma chave = 409).
- **Escopo — NÃO fazer:** Não commitar nas branches #26/#34; não mostrar soma em dinheiro (D03); não mudar o padrão sem a decisão do dono.
- **Arquivos/objetos esperados:** `src/lib/briefing.ts`, `scripts/audit-plan-scenarios.mjs`.
- **Checklist de conclusão:**
  - [ ] npm run test:decision-groups → passa
  - [ ] npx playwright test tests/storefront.spec.ts -g 'alternativa' → passa nos 3 navegadores
  - [ ] rg -c 'unitPrice/R\$' src/lib/decision-groups.mjs → 0
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário atualizado: APV1-13 → resolvido (E035)
- **Evidência a anexar:** PR, deploy e resposta real da rota · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E036 — Rascunho do briefing salvo no navegador, com a política decidida (PR #25)

- **Rastreio:** APV1-14, OBS-PRIV-01
- **Onda / ordem:** onda 2 · depois de E033 · paralelizável com E035, E037, E040
- **Objetivo de negócio:** o comprador não perde o que preencheu ao recarregar a página.
- **Tipo:** código-front · **Risco:** R3 · **Esforço:** M · **Aprovação humana:** sim
- **Decisão pendente:** DP09
- **Contexto mínimo:** APV1-14 (backlog de aproveitamento, 28/11): Na main o rascunho vive só na memória da aba, como o backlog manda enquanto não houver política. A PR #25 grava o rascunho no navegador por 7 dias, sem os campos de contato (…). Evidência: `src/components/Storefront.tsx:142-143`. Relacionados: OBS-PRIV-01.
- **Escopo — fazer:**
  1. Decisão do dono (prazo, campos, aviso) registrada em docs/GOVERNANCA_PRIVACIDADE_PRE_LANCAMENTO.md.
  2. Só leitura: `git fetch origin pull/25/head && git diff origin/main...FETCH_HEAD`.
  3. Abrir PR NOVA a partir da main já com a E006 concluída, reaplicando o conteúdo (a branch da PR original é de outro agente: só leitura); deixar a linha do CSV de fora (vai na E041): src/lib/draft-continuity.mjs, scripts/tests/draft-continuity.test.mjs, trecho de Storefront.tsx, script (…).
  4. Na PR nova: aplicar a política decidida (tirar `message` se for o caso); apagar o rascunho também após resposta com protocolo (201/200/202) e BRIEFING_PENDING; atualizar src/app/privacidade/page.tsx e docs/INVENTARIO_PRIVACIDADE_RUNTIME.md.
  5. CI 'verify' e 'test' verdes na PR nova; merge por squash; fechar a PR original com link para a nova (#25) e fechar #34 como duplicada.
- **Escopo — NÃO fazer:** Não commitar nas branches #25/#34; não gravar nome, empresa, e-mail ou telefone; não mergear sem atualizar a página de privacidade.
- **Arquivos/objetos esperados:** `src/components/Storefront.tsx`, `src/app/privacidade/page.tsx`, `src/lib/draft-continuity.mjs` (novo), `scripts/tests/draft-continuity.test.mjs` (novo).
- **Checklist de conclusão:**
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] npm run test:draft-continuity → passa
  - [ ] npx playwright test tests/storefront.spec.ts -g 'rascunho' → passa nos 3 navegadores
  - [ ] npx playwright test tests/storefront.spec.ts -g 'não instala cookies' → passa com a nova chave declarada
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário atualizado: APV1-14 → resolvido (E036)
- **Evidência a anexar:** PR, deploy e captura do comportamento no ar · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E037 — Curadoria guiada: reaplicar a PR #23 sobre a main

- **Rastreio:** APV1-03
- **Onda / ordem:** onda 2 · depois de E033 · paralelizável com E034–E036
- **Objetivo de negócio:** quem não sabe o que procurar chega às peças por perguntas simples.
- **Tipo:** código-front · **Risco:** R3 · **Esforço:** M · **Aprovação humana:** sim
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** APV1-03 (backlog de aproveitamento, 28/11): Nada na main (não existem src/lib/guided-curation.mjs nem src/components/GuidedCuration.tsx). A PR #23 entrega o painel ligado à tela (importado e usado em Storefront.tsx), 7 (…).
- **Escopo — fazer:**
  1. Só leitura: `git fetch origin pull/23/head && git diff origin/main...FETCH_HEAD`.
  2. Abrir PR NOVA a partir da main já com a E006 concluída, reaplicando o conteúdo (a branch da PR original é de outro agente: só leitura); deixar a linha do CSV de fora (vai na E041): src/lib/guided-curation.mjs, src/components/GuidedCuration.tsx, scripts/tests/guided-curation.test.mjs (…).
- **Escopo — NÃO fazer:** Não commitar na branch da PR #23; não incluir a linha do CSV.
- **Arquivos/objetos esperados:** `src/lib/guided-curation.mjs` (novo), `src/components/GuidedCuration.tsx` (novo), `scripts/tests/guided-curation.test.mjs` (novo).
- **Checklist de conclusão:**
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] npm run test:guided-curation → passa
  - [ ] rg -c 'GuidedCuration' src/components/Storefront.tsx → ≥ 2
  - [ ] rg -c 'três perguntas' src/components/GuidedCuration.tsx → 0
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário: parte de APV1-03 anotada (E037)
- **Evidência a anexar:** PR, deploy e captura do comportamento no ar · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E038 — Curadoria guiada: saída útil quando nada combina

- **Rastreio:** APV1-03
- **Onda / ordem:** onda 2 · depois de E037 · paralelizável com nenhuma
- **Objetivo de negócio:** o comprador não fica em tela vazia depois de responder as perguntas.
- **Tipo:** código-front · **Risco:** R1 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** APV1-03 (backlog de aproveitamento, 28/11): Nada na main (não existem src/lib/guided-curation.mjs nem src/components/GuidedCuration.tsx). A PR #23 entrega o painel ligado à tela (importado e usado em Storefront.tsx), 7 (…).
- **Escopo — fazer:**
  1. Na PR nova corrigir: manter as respostas no Storefront (estado elevado) e mostrar a mensagem de afrouxar filtro quando o resultado for zero; ajustar título para o número real de perguntas; trocar a pergunta de volume por 'Quantidade total do pedido'.
  2. Adicionar teste de navegador do zero resultado (respostas que não casam → mensagem 'Tente variar' visível).
  3. CI 'verify' e 'test' verdes na PR nova; merge por squash; fechar a PR original com link para a nova (#23) e fechar #35 e #36 como duplicadas.
- **Escopo — NÃO fazer:** Não commitar nas branches das PRs #23, #35 ou #36; não criar motor de recomendação paralelo aos filtros existentes.
- **Arquivos/objetos esperados:** ⚠️ confirmar na execução (prováveis: `src/lib/catalog-library.ts`).
- **Checklist de conclusão:**
  - [ ] npm run test:guided-curation → passa
  - [ ] npx playwright test tests/storefront.spec.ts -g 'curadoria guiada' → passa em chromium, firefox e webkit
  - [ ] rg -c 'GuidedCuration' src/components/Storefront.tsx → ≥ 2
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário atualizado: APV1-03 → resolvido (E038)
- **Evidência a anexar:** PR, deploy e captura do comportamento no ar · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.
