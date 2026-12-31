# Onda 1: Voltar a publicar e a conferir o catálogo — E006 a E014

Objetivo: Mudanças voltam a entrar no site e a vitrine volta a ser conferida com o cadastro todo dia, com aviso quando parar. Leia antes as [regras globais](../PLANO_200_ETAPAS.md#4-regras-globais-de-execução); as decisões DPnn estão em [DECISOES_PENDENTES.md](../DECISOES_PENDENTES.md).

Dependências (a seta aponta para a etapa que espera):

```mermaid
graph LR
  E001 --> E006
  E006 --> E007 & E009 & E012 & E018 & E019 & E021 & E023
  E005 --> E007 & E008
  E007 --> E008 & E020 & E024
  E004 --> E010
  E009 --> E010 & E014 & E016
  E010 --> E011 & E015
  E012 --> E013
  E016 --> E017
  E011 --> E020 & E024
  E021 --> E022
  E013 --> E024
```

### E006 — Trocar as datas fixas vencidas do teste do briefing por datas relativas

- **Rastreio:** OBS-CI-01, P-183, P-115
- **Onda / ordem:** onda 1 · depois de E001 · paralelizável com nenhuma
- **Objetivo de negócio:** qualquer correção volta a conseguir entrar no site; hoje toda PR é reprovada.
- **Tipo:** teste · **Risco:** R1 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-CI-01 (conferência de 31/12): O teste 'briefing estruturado preserva dados e exporta escopo correto' preenche o recebimento com 2026-12-01 e o evento com 2026-11-30 e 2026-12-10. Evidência: `tests/storefront.spec.ts:431-432`. Relacionados: P-183, P-115.
- **Escopo — fazer:**
  1. PR só de teste a partir da main: em tests/storefront.spec.ts criar o auxiliar `emDias(n)` (data local AAAA-MM-DD de hoje + n dias) e usar emDias(30) no recebimento, emDias(29) no primeiro evento, emDias(40) no segundo e na asserção 'Data do evento: ...'.
  2. Conferir a CI da PR: 'Quality gates' (verify) e 'Isolated database contracts' (test) verdes; se o webkit falhar em tests/catalogs.spec.ts:100, reexecutar e anotar na PR (ver OBS-PRS-30).
  3. Merge por squash com CI verde.
- **Escopo — NÃO fazer:** Não mexer no componente nem na validação; não alterar outros testes; não aumentar timeout.
- **Arquivos/objetos esperados:** `tests/storefront.spec.ts`, `tests/catalogs.spec.ts`.
- **Checklist de conclusão:**
  - [ ] `rg -n "2026-1[12]-" tests/storefront.spec.ts` → 0 ocorrências em campo com data mínima
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Run na `main` com o teste ou passo novo executado (link)
  - [ ] Inventário: parte de OBS-CI-01, P-183, P-115 anotada (E006)
- **Evidência a anexar:** link da PR e do run com o teste executado · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E007 — Conferir a verificação automática na main e o deployment de produção do commit

- **Rastreio:** OBS-CI-01, P-183, OBS-DEPLOY-01
- **Onda / ordem:** onda 1 · depois de E005, E006 · paralelizável com nenhuma
- **Objetivo de negócio:** fica provado que o que entra na main chega ao site.
- **Tipo:** verificação · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-CI-01 (conferência de 31/12): Destravar a CI: teste do briefing estruturado usa data fixa que já passou. OBS-DEPLOY-01 (conferência de 31/12): Descobrir por que a Vercel não registra deployment desde 04/12 e garantir que o próximo merge publique. Relacionados: P-183.
- **Escopo — fazer:**
  1. (OBS-CI-01) Conferir o run de 'Quality gates' no commit novo da main e o status de deployment da Vercel desse commit (desde 11/12 os pushes de PR não geraram deployment; motivo não lido).
  2. (OBS-DEPLOY-01) Prova: no primeiro merge na main depois disso, conferir deployment de produção do SHA e GET /api/catalog?pageSize=24 → 200 com 8 itens; anotar no arquivo de evidência.
- **Escopo — NÃO fazer:** Não corrigir nada nesta etapa; só ler e registrar.
- **Arquivos/objetos esperados:** `docs/plano-execucao-2026-12-25/EXECUCAO.md`.
- **Checklist de conclusão:**
  - [ ] Run de "Quality gates" do commit novo da main = success (id registrado)
  - [ ] Status de deployment da Vercel do mesmo SHA = concluído (id registrado) ou bloqueio descrito
  - [ ] Resultado registrado em `EXECUCAO.md` + decisão de fluxo (seguir / reabrir a etapa de origem)
  - [ ] Inventário atualizado: OBS-CI-01, P-183 → resolvido (E007)
- **Evidência a anexar:** saída das leituras, com data · **Rollback:** não se aplica (só leitura) · **Se travar:** regra 11.

### E008 — Restabelecer os deployments conforme a causa lida na Vercel

- **Rastreio:** OBS-DEPLOY-01, P-191
- **Onda / ordem:** onda 1 · depois de E005, E007 · paralelizável com nenhuma
- **Objetivo de negócio:** o site volta a receber as mudanças aprovadas.
- **Tipo:** config-painel · **Risco:** R3 · **Esforço:** P · **Aprovação humana:** sim
- **Decisão pendente:** DP03, DP23
- **Contexto mínimo:** OBS-DEPLOY-01 (conferência de 31/12): Descobrir por que a Vercel não registra deployment desde 04/12 e garantir que o próximo merge publique. P-191 (critério 191 do plano de 23/09): Ambientes separados (prévia, homologação, produção) e domínio comercial.
- **Escopo — fazer:**
  1. (OBS-DEPLOY-01) Decisão do dono sobre prévias.
  2. (OBS-DEPLOY-01) PR de preparação (R3): se houver regra a manter, versioná-la em vercel.json na raiz; se a regra for removida, o dono ajusta o painel e o PR só registra a decisão no documento.
  3. (P-191) PR: vercel.json versionando a regra de prévias decidida.
- **Escopo — NÃO fazer:** Não religar nada que gere custo sem o sim do dono; não versionar segredo.
- **Arquivos/objetos esperados:** painel do serviço (sem arquivo de código).
- **Checklist de conclusão:**
  - [ ] Estado anterior registrado (consulta ou leitura do painel, com data)
  - [ ] Aprovação humana registrada (quem/quando) antes de qualquer mudança no painel ou merge do vercel.json
  - [ ] Configuração anterior registrada em docs/audit/<data>-vercel-deployments.md (só nomes e regras, sem valores)
  - [ ] Deployment de produção do SHA da main concluído (id registrado)
  - [ ] `curl -s -o /dev/null -w "%{http_code}" "https://<alias>/api/catalog?pageSize=24"` → 200
  - [ ] Ajuste lido depois de aplicado, com data (segredo: só o nome)
  - [ ] Inventário atualizado: OBS-DEPLOY-01 → resolvido (E008)
- **Evidência a anexar:** aprovação do dono e leitura antes e depois, sem valor de segredo · **Rollback:** voltar ao valor anterior registrado antes do ajuste · **Se travar:** regra 11.

### E009 — Fazer a réplica dizer qual peça e qual campo reprovou

- **Rastreio:** OBS-REPLICA-01, OBS-OBSERV-02, P-42, APV1-25
- **Onda / ordem:** onda 1 · depois de E006 · paralelizável com E012, E013, E018
- **Objetivo de negócio:** a próxima parada da réplica é diagnosticada em minutos, não em semanas.
- **Tipo:** script · **Risco:** R2 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-REPLICA-01 (conferência de 31/12): Descobrir qual produto/campo viola o contrato (o log e o console só mostram a frase genérica), decidir a correção e voltar a ter execução diária verde. Evidência: `scripts/lib/catalog-source.mjs:74-116`. Relacionados: OBS-OBSERV-02, P-42, APV1-25.
- **Escopo — fazer:**
  1. PR de diagnóstico: scripts/lib/catalog-source.mjs passa a dizer qual id e qual campo violou (sem imprimir o valor) e a separar 'linhas ausentes' de 'campo inválido'; novos casos em scripts/tests/catalog-boundary.test.mjs.
- **Escopo — NÃO fazer:** Não imprimir o valor do campo; não afrouxar nenhuma regra do contrato nesta etapa.
- **Arquivos/objetos esperados:** `scripts/lib/catalog-source.mjs`, `scripts/tests/catalog-boundary.test.mjs`.
- **Checklist de conclusão:**
  - [ ] `node --test scripts/tests/catalog-boundary.test.mjs` → passa com os casos novos (id e campo na mensagem, sem valor)
  - [ ] Checks verdes; PR mergeada; run manual do workflow sem escrita mostra id e campo no log
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Execução real com saída anexada (comando ou run)
  - [ ] Inventário: parte de OBS-REPLICA-01, OBS-OBSERV-02, P-42, APV1-25 anotada (E009)
- **Evidência a anexar:** link da PR e saída da execução real · **Rollback:** reverter a PR; a próxima execução usa a versão anterior · **Se travar:** regra 11.

### E010 — Corrigir a causa da réplica parada conforme a decisão do dono

- **Rastreio:** OBS-REPLICA-01, OBS-OBSERV-02, P-42
- **Onda / ordem:** onda 1 · depois de E004, E009 · paralelizável com E012, E013, E016
- **Objetivo de negócio:** a vitrine volta a refletir o cadastro de produtos.
- **Tipo:** script · **Risco:** R2 · **Esforço:** M · **Aprovação humana:** sim
- **Decisão pendente:** DP04
- **Contexto mínimo:** OBS-REPLICA-01 (conferência de 31/12): Restabelecer a réplica diária gestão→premium, parada desde 12/12 por violação do contrato de origem. P-42 (critério 42 do plano de 23/09): Manter os oito produtos com ID, SKU e nome de origem sincronizados com o cadastro. Relacionados: OBS-OBSERV-02.
- **Escopo — fazer:**
  1. (OBS-REPLICA-01) Decisão do dono com o achado da E004, anotada no arquivo de evidência. Se a escolha for corrigir o cadastro, é um pedido ao responsável pelo Promo Gifts V4: este projeto não escreve lá.
  2. (OBS-REPLICA-01) PR da correção escolhida neste repo (ajuste de contrato com teste, ou troca de peça pela 'Sequência obrigatória' de docs/FLUXO_PUBLICACAO_EDITORIAL.md; o snapshot precisa continuar com 8 itens).
  3. (P-42) Conforme o diagnóstico: pedir a correção do cadastro a quem mantém a gestão (origem somente leitura aqui) ou PR ajustando o limite com revisão da ficha em docs/editorial/product-review.json.
- **Escopo — NÃO fazer:** Não escrever no banco de origem a partir deste projeto; não trocar peça sem a sequência de docs/FLUXO_PUBLICACAO_EDITORIAL.md.
- **Arquivos/objetos esperados:** `docs/FLUXO_PUBLICACAO_EDITORIAL.md`, `docs/editorial/product-review.json`.
- **Checklist de conclusão:**
  - [ ] Aprovação humana registrada (quem/quando) com a opção escolhida em DP04
  - [ ] Se a correção for no cadastro da gestão: data e responsável registrados em docs/audit/<data>-replica-parada.md
  - [ ] Se for neste repositório: `node --test scripts/tests/catalog-boundary.test.mjs` → passa; checks verdes; PR mergeada
  - [ ] `npm run check:catalog-source` → sai com código 0
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Execução real com saída anexada (comando ou run)
  - [ ] Inventário: parte de OBS-REPLICA-01, OBS-OBSERV-02, P-42 anotada (E010)
- **Evidência a anexar:** link da PR e saída da execução real · **Rollback:** reverter a PR; a próxima execução usa a versão anterior · **Se travar:** regra 11.

### E011 — Conferir a réplica agendada verde e o sinal de vida no console

- **Rastreio:** OBS-REPLICA-01, OBS-OBSERV-02, P-42
- **Onda / ordem:** onda 1 · depois de E010 · paralelizável com nenhuma
- **Objetivo de negócio:** fica provado que a conferência diária voltou.
- **Tipo:** verificação · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-REPLICA-01 (conferência de 31/12): Restabelecer a réplica diária gestão→premium, parada desde 12/12 por violação do contrato de origem. P-42 (critério 42 do plano de 23/09): Manter os oito produtos com ID, SKU e nome de origem sincronizados com o cadastro. Relacionados: OBS-OBSERV-02.
- **Escopo — fazer:**
  1. (OBS-REPLICA-01) Conferir a execução agendada seguinte (11:17 UTC) verde e o heartbeat em success; anotar no arquivo de evidência.
  2. (P-42) Conferir a execução agendada seguinte e o card 'Réplica da gestão' no console.
- **Escopo — NÃO fazer:** Não corrigir nada nesta etapa; só ler e registrar.
- **Arquivos/objetos esperados:** `docs/plano-execucao-2026-12-25/EXECUCAO.md`.
- **Checklist de conclusão:**
  - [ ] Run agendado de "Catalog source guard" do dia seguinte = success (id registrado)
  - [ ] `select last_status, last_success_at from public.premium_catalog_sync_state;` → success, data do dia
  - [ ] Resultado registrado em `EXECUCAO.md` + decisão de fluxo (seguir / reabrir a etapa de origem)
  - [ ] Inventário atualizado: OBS-REPLICA-01, OBS-OBSERV-02 → resolvido (E011)
- **Evidência a anexar:** saída das leituras, com data · **Rollback:** não se aplica (só leitura) · **Se travar:** regra 11.

### E012 — Preparar o aviso automático quando a réplica falhar

- **Rastreio:** OBS-REPLICA-02, APV1-25, OBS-OBSERV-01
- **Onda / ordem:** onda 1 · depois de E006 · paralelizável com E009, E010, E014
- **Objetivo de negócio:** alguém é avisado no mesmo dia em que a conferência do catálogo parar.
- **Tipo:** workflow-CI · **Risco:** R3 · **Esforço:** P · **Aprovação humana:** sim
- **Decisão pendente:** DP05
- **Contexto mínimo:** OBS-REPLICA-02 (OBSERVABILIDADE_E_ALERTAS.md): O sistema registra a falha e mostra no console, mas não avisa ninguém: 20 falhas seguidas passaram sem reação. Evidência: `.github/workflows/catalog-source-guard.yml:21-22`. Relacionados: APV1-25, OBS-OBSERV-01.
- **Escopo — fazer:**
  1. PR de preparação (workflow): em .github/workflows/catalog-source-guard.yml, acrescentar permissions issues: write e um último passo 'if: failure()' que abre ou comenta a issue 'Replicação do catálogo parada' com o link da execução.
  2. No mesmo PR: linha nova em docs/OBSERVABILIDADE_E_ALERTAS.md ('Réplica da gestão parada': 1 falha agendada ou 48 h sem sucesso; fonte workflow + premium_catalog_sync_state; responsável; procedimento = passos do OBS-REPLICA-01) e ajuste de docs/CONSOLE_DE_OPERACAO.md:201.
- **Escopo — NÃO fazer:** Não ampliar permissões além de `issues: write` nesse job; não enviar dado do cadastro no aviso.
- **Arquivos/objetos esperados:** `.github/workflows/catalog-source-guard.yml`.
- **Checklist de conclusão:**
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] grep -c 'if: failure()' .github/workflows/catalog-source-guard.yml → 1
  - [ ] grep -ci 'réplica da gestão' docs/OBSERVABILIDADE_E_ALERTAS.md → 1 ou mais
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Run na `main` com o teste ou passo novo executado (link)
  - [ ] Inventário: parte de OBS-REPLICA-02, APV1-25, OBS-OBSERV-01 anotada (E012)
- **Evidência a anexar:** link da PR e do run com o passo novo · **Rollback:** reverter a PR do workflow · **Se travar:** regra 11.

### E013 — Aplicar o aviso e provar que ele chega

- **Rastreio:** OBS-REPLICA-02, APV1-25
- **Onda / ordem:** onda 1 · depois de E012 · paralelizável com E009, E010, E014
- **Objetivo de negócio:** o aviso deixa de ser promessa de documento.
- **Tipo:** workflow-CI · **Risco:** R3 · **Esforço:** P · **Aprovação humana:** sim
- **Decisão pendente:** DP05
- **Contexto mínimo:** OBS-REPLICA-02 (OBSERVABILIDADE_E_ALERTAS.md): Avisar alguém quando a réplica diária falhar ou ficar parada. APV1-25 (backlog de aproveitamento, 28/11): Saúde e alertas operacionais (fila, idade da pendência, falhas por estágio, responsável).
- **Escopo — fazer:**
  1. (OBS-REPLICA-02) Aplicação: mergear enquanto a rotina ainda falha, para a execução agendada seguinte provar o aviso; conferir a issue criada e o recebimento pela pessoa nomeada.
  2. (APV1-25) Coleta de evidência: disparo manual (workflow_dispatch) com falha simulada e registro em docs/audit/ da issue criada.
- **Escopo — NÃO fazer:** Não colocar no aviso nome de produto, valor do cadastro ou segredo; não criar dependência paga de monitoramento sem o dono aprovar.
- **Arquivos/objetos esperados:** `docs/audit/<arquivo>` (novo).
- **Checklist de conclusão:**
  - [ ] Aprovação humana registrada (quem/quando) antes do merge do workflow
  - [ ] Issue criada pela execução com falha (número registrado) e recebimento confirmado por quem foi nomeado em DP05
  - [ ] Registro em docs/audit/<data>-aviso-replica.md
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Run na `main` com o teste ou passo novo executado (link)
  - [ ] Inventário atualizado: OBS-REPLICA-02 → resolvido (E013)
- **Evidência a anexar:** link da PR e do run com o passo novo · **Rollback:** reverter a PR do workflow · **Se travar:** regra 11.

### E014 — Peça fora do ar deixa de interromper a réplica das outras

- **Rastreio:** OBS-CONSOLE-02
- **Onda / ordem:** onda 1 · depois de E009 · paralelizável com E012, E013, E017
- **Objetivo de negócio:** tirar uma peça do ar pelo console não derruba a atualização das demais.
- **Tipo:** script · **Risco:** R2 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** DP15
- **Contexto mínimo:** OBS-CONSOLE-02 (CATALOGO_ORIGEM_SOMENTE_LEITURA.md): Por desenho, se qualquer peça da curadoria estiver com published=false, a réplica inteira falha todo dia ('A product was manually unpublished. Evidência: `scripts/sync-site-catalog.mjs:200-203`.
- **Escopo — fazer:**
  1. PR: em scripts/sync-site-catalog.mjs, trocar a interrupção por aviso (peça fora do ar é mantida como está e as outras são atualizadas); ajustar os testes de scripts/tests/catalog-boundary.test.mjs que hoje esperam a parada.
  2. No mesmo PR: docs/CATALOGO_ORIGEM_SOMENTE_LEITURA.md:46 e docs/FLUXO_PUBLICACAO_EDITORIAL.md:26 e :90 com o novo comportamento.
  3. Conferir numa execução manual sem escrita (workflow_dispatch com write desmarcado) que a simulação passa.
- **Escopo — NÃO fazer:** Nunca enviar published=true para peça existente; não mexer na janela de publicação.
- **Arquivos/objetos esperados:** `scripts/sync-site-catalog.mjs`, `scripts/tests/catalog-boundary.test.mjs`.
- **Checklist de conclusão:**
  - [ ] node --test scripts/tests/catalog-boundary.test.mjs → passa, com caso '1 peça fora do ar: réplica termina com sucesso e ela continua fora'
  - [ ] grep -c 'manually unpublished; sync stopped' scripts/sync-site-catalog.mjs → 0
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Execução real com saída anexada (comando ou run)
  - [ ] Inventário atualizado: OBS-CONSOLE-02 → resolvido (E014)
- **Evidência a anexar:** link da PR e saída da execução real · **Rollback:** reverter a PR; a próxima execução usa a versão anterior · **Se travar:** regra 11.
