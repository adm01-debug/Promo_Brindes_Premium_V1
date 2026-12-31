# Onda 3: Documentos que dizem o contrário do sistema — E047 a E058

Objetivo: README, contratos e auditorias voltam a descrever o que está no ar. Leia antes as [regras globais](../PLANO_200_ETAPAS.md#4-regras-globais-de-execução); as decisões DPnn estão em [DECISOES_PENDENTES.md](../DECISOES_PENDENTES.md).

Dependências (a seta aponta para a etapa que espera):

```mermaid
graph LR
  E001 --> E047 & E048 & E049 & E051 & E055 & E056 & E057 & E058 & E059 & E060 & E061 & E062 & E063 & E064 & E065 & E066
  E007 --> E050 & E053 & E068 & E069
  E002 --> E052
  E003 --> E054
  E013 --> E067
  E061 --> E068
  E047 --> E070
  E068 --> E070
```

### E047 — README: réplica diária, console, ficha técnica, comandos e workflows

- **Rastreio:** OBS-README-01, OBS-README-02, OBS-README-03
- **Onda / ordem:** onda 3 · depois de E001 · paralelizável com E050, E053, E054
- **Objetivo de negócio:** quem chega ao projeto lê o que o sistema faz hoje.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-README-01 (README.md): README diz que não há atualização automática do catálogo; existe réplica diária. OBS-README-02 (README.md): README parado em 23/09: não cita console, ficha técnica nem réplica; lista de documentos incompleta. OBS-README-03 (README.md): Lista de comandos do README não bate com o que o CI roda.
- **Escopo — fazer:**
  1. (OBS-README-01) PR só de docs: substituir a frase da linha 107 pelo texto acima.
  2. (OBS-README-02) PR só de docs: reescrever a linha 24, acrescentar três itens em 'O que funciona' (console, ficha técnica, réplica diária), incluir docs/CONSOLE_DE_OPERACAO.md e os 14 registros de docs/audit/ em 'Documentação' e .github/workflows em 'Estrutura'.
  3. (OBS-README-03) PR só de docs: completar a lista de comandos na ordem do quality.yml, corrigir a linha 109 e citar os três workflows na linha 111.
- **Escopo — NÃO fazer:** Nada além dos itens do rastreio; não refatorar o que funciona.
- **Arquivos/objetos esperados:** `docs/CONSOLE_DE_OPERACAO.md`, `.github/workflows/quality.yml`.
- **Checklist de conclusão:**
  - [ ] grep -c 'Não há atualização automática' README.md → 0
  - [ ] grep -c 'catalog-source-guard' README.md → 1 ou mais
  - [ ] grep -c 'CONSOLE_DE_OPERACAO' README.md → 1
  - [ ] grep -c 'sincronizados no banco dedicado da vitrine em 22/09/2026' README.md → 0
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário atualizado: OBS-README-01, OBS-README-02, OBS-README-03 → resolvido (E047)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E048 — Documento da origem: campos conferidos e contagens datadas

- **Rastreio:** OBS-ORIGEM-01
- **Onda / ordem:** onda 3 · depois de E001 · paralelizável com nenhuma
- **Objetivo de negócio:** a regra de conferência com o cadastro fica escrita como o código a aplica.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-ORIGEM-01 (CATALOGO_ORIGEM_SOMENTE_LEITURA.md): Linha 44 diz que 'IDs, SKU, nome original, mínimo e elegibilidade de personalização precisam coincidir com a origem'. Evidência: `scripts/lib/catalog-source.mjs:188-196`.
- **Escopo — fazer:**
  1. PR só de docs: reescrever a linha 44 com os sete campos e marcar a linha 57 como 'medido em 22/09/2026'.
- **Escopo — NÃO fazer:** Nada além dos itens do rastreio; não refatorar o que funciona.
- **Arquivos/objetos esperados:** ⚠️ confirmar na execução (prováveis: `scripts/lib/catalog-source.mjs`, `.github/workflows/catalog-source-guard.yml`, `scripts/check-editorial-live.mjs`).
- **Checklist de conclusão:**
  - [ ] grep -c 'nome original, mínimo e elegibilidade de personalização precisam coincidir' docs/CATALOGO_ORIGEM_SOMENTE_LEITURA.md → 0
  - [ ] grep -c 'materiais, medidas e peso' docs/CATALOGO_ORIGEM_SOMENTE_LEITURA.md → 1 ou mais
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário atualizado: OBS-ORIGEM-01 → resolvido (E048)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E049 — Documento das coleções: contagens e estado vencidos

- **Rastreio:** OBS-CATALOGOS-04
- **Onda / ordem:** onda 3 · depois de E001 · paralelizável com nenhuma
- **Objetivo de negócio:** os números citados como prova voltam a bater com os testes.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-CATALOGOS-04 (CATALOGOS.md): Linha 51: 'Os onze testes isolados' → hoje são 13 em scripts/tests/catalog-library.test.mjs. Linha 53: '141 testes de navegador. Evidência: `scripts/tests/catalog-library.test.mjs`.
- **Escopo — fazer:**
  1. PR só de docs: corrigir as três linhas com os valores acima, datando o que for medição histórica.
- **Escopo — NÃO fazer:** Não mudar o estado dos gates de lançamento neste PR.
- **Arquivos/objetos esperados:** ⚠️ confirmar na execução (prováveis: `scripts/tests/catalog-library.test.mjs`, `tests/catalogs.spec.ts`, `docs/editorial/product-review.json`).
- **Checklist de conclusão:**
  - [ ] grep -c 'onze testes' docs/CATALOGOS.md → 0
  - [ ] grep -c 'continuam pendentes' docs/CATALOGOS.md → 0
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário atualizado: OBS-CATALOGOS-04 → resolvido (E049)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E050 — Auditoria e registro do Super Filtro: afirmações vencidas

- **Rastreio:** OBS-SFAUD-03, OBS-SFIMPL-01
- **Onda / ordem:** onda 3 · depois de E007 · paralelizável com E047, E051, E052
- **Objetivo de negócio:** a auditoria dos filtros deixa de descrever como pendente o que já existe.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-SFAUD-03 (AUDITORIA_SUPER_FILTRO.md): Corrigir afirmações vencidas da auditoria do Super Filtro. OBS-SFIMPL-01 (2026-09-22-super-filter-implementation.md): Atualizar a versão do contrato e datar as contagens no registro de implementação da descoberta.
- **Escopo — fazer:**
  1. (OBS-SFAUD-03) PR só de docs: aplicar as cinco correções acima em docs/AUDITORIA_SUPER_FILTRO.md, com nota datada de revalidação.
  2. (OBS-SFIMPL-01) Ler no log da última execução verde do Quality gates (ou rodar `npm run test:catalog-boundary`) o total de testes de fronteira do dia.
  3. (OBS-SFIMPL-01) PR só de docs com a versão .3 na linha 9 e o total remedido (com data e commit) na linha 30.
- **Escopo — NÃO fazer:** Não reescrever a análise do V4 (seções 2 a 4), que é histórica.
- **Arquivos/objetos esperados:** `docs/AUDITORIA_SUPER_FILTRO.md`.
- **Checklist de conclusão:**
  - [ ] grep -c '2026-09-22.2' docs/AUDITORIA_SUPER_FILTRO.md → 0
  - [ ] grep -c 'ainda \*\*não implementado\*\*' docs/AUDITORIA_SUPER_FILTRO.md → 0
  - [ ] grep -c '2026-09-22.2' docs/audit/2026-09-22-super-filter-implementation.md → 0
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário atualizado: OBS-SFAUD-03, OBS-SFIMPL-01 → resolvido (E050)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E051 — Guia de publicação passa a citar o console

- **Rastreio:** OBS-FLUXO-01
- **Onda / ordem:** onda 3 · depois de E001 · paralelizável com E050, E053, E054
- **Objetivo de negócio:** o operador sabe que há dois caminhos para publicar e retirar peça.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-FLUXO-01 (FLUXO_PUBLICACAO_EDITORIAL.md): Desde 26/11 a aba Catálogo do console aplica publicação e janela (com digitação do SKU e trava por revisão). Evidência: `docs/FLUXO_PUBLICACAO_EDITORIAL.md`.
- **Escopo — fazer:**
  1. PR só de docs: corrigir a linha 11 e acrescentar seção curta 'Pelo console /operacoes' apontando para docs/CONSOLE_DE_OPERACAO.md.
- **Escopo — NÃO fazer:** Nada além dos itens do rastreio; não refatorar o que funciona.
- **Arquivos/objetos esperados:** `docs/CONSOLE_DE_OPERACAO.md`.
- **Checklist de conclusão:**
  - [ ] grep -c 'único procedimento documentado' docs/FLUXO_PUBLICACAO_EDITORIAL.md → 0
  - [ ] grep -c 'operacoes' docs/FLUXO_PUBLICACAO_EDITORIAL.md → 1 ou mais
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário atualizado: OBS-FLUXO-01 → resolvido (E051)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E052 — Documento do banco da vitrine ao estado de hoje, depois de conferir no banco

- **Rastreio:** OBS-DB-01, OBS-CONSOLE-08, P-123
- **Onda / ordem:** onda 3 · depois de E002 · paralelizável com E050, E053, E054
- **Objetivo de negócio:** o inventário do banco usado como prova de segurança volta a ser verdadeiro.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-DB-01 (SUPABASE_SITE_DATABASE.md): Documento do banco da vitrine corrigido para o estado de hoje (16 migrations, 5 tabelas, réplica diária). OBS-CONSOLE-08 (CONSOLE_DE_OPERACAO.md): Revalidar no banco premium o inventário, as permissões e o registro de migrations descritos no console. P-123 (critério 123 do plano de 23/09): Inventário datado de grants, views, políticas e funções dos bancos (premium e origem comercial).
- **Escopo — fazer:**
  1. (OBS-DB-01) Só leitura: `select count(*), max(version) from supabase_migrations.schema_migrations;` → 16, 20261126173000; `select count(*) from pg_class c join pg_namespace n on n.oid=c.relnamespace where n.nspname='public' and c.relkind='r' and c.relrowsecurity;` → 5.
  2. (OBS-DB-01) PR só de docs: corrigir as linhas citadas de docs/SUPABASE_SITE_DATABASE.md (data da verificação, lista de migrations, 5 tabelas, matriz completa, réplica diária e registro de execução).
  3. (OBS-CONSOLE-08) Se algum valor divergir, abrir item próprio com a diferença; se conferir, anotar a data em docs/CONSOLE_DE_OPERACAO.md.
  4. (P-123) PR só de docs: reescrever docs/audit/plan-database-check.json com a data da consulta (5 tabelas, 16 migrations, política, grants por role) mantendo o formato atual.
- **Escopo — NÃO fazer:** Só documentação; nenhum GRANT/REVOKE novo.
- **Arquivos/objetos esperados:** `docs/SUPABASE_SITE_DATABASE.md`, `docs/CONSOLE_DE_OPERACAO.md`, `docs/audit/plan-database-check.json`.
- **Checklist de conclusão:**
  - [ ] rg -c '20261126173000' docs/SUPABASE_SITE_DATABASE.md → ≥1
  - [ ] rg -c 'três tabelas' docs/SUPABASE_SITE_DATABASE.md → 0
  - [ ] select count(*) from supabase_migrations.schema_migrations; → 16
  - [ ] select count(*) from pg_policies where schemaname='public'; → 1
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário atualizado: OBS-DB-01, OBS-CONSOLE-08 → resolvido (E052)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E053 — Documento de validação ao estado de hoje

- **Rastreio:** OBS-VALID-01
- **Onda / ordem:** onda 3 · depois de E007 · paralelizável com E047, E051, E052
- **Objetivo de negócio:** a página que resume "o que foi testado" deixa de citar estado de setembro como atual.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-VALID-01 (VALIDACAO.md): O cabeçalho diz 23/09 (:3) mas a linha 13 já traz números de 26/11. A linha 87 afirma que as migrations chegaram à versão 20260923071500 (hoje são 16, até 20261126173000).
- **Escopo — fazer:**
  1. PR só de docs: corrigir as cinco linhas de docs/VALIDACAO.md com data, ID do run e contagens conferidas.
- **Escopo — NÃO fazer:** Não apagar o histórico das medições antigas; só datar e acrescentar o estado atual.
- **Arquivos/objetos esperados:** `docs/VALIDACAO.md`.
- **Checklist de conclusão:**
  - [ ] rg -c '20261126173000' docs/VALIDACAO.md → ≥1
  - [ ] rg -c '^Data: 23/09/2026' docs/VALIDACAO.md → 0
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário atualizado: OBS-VALID-01 → resolvido (E053)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E054 — Auditoria de release: nota sobre a proteção da main

- **Rastreio:** OBS-RELEASE-01
- **Onda / ordem:** onda 3 · depois de E003 · paralelizável com E047, E051, E052
- **Objetivo de negócio:** o documento deixa de afirmar que a main está desprotegida.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-RELEASE-01 (2026-09-22-release-operations.md): As linhas 26-28 afirmam que a main não possui proteção e que um build pode chegar à produção com Quality ou Database reprovado. Evidência: `docs/audit/2026-09-23-security-release-hardening.md:41`.
- **Escopo — fazer:**
  1. PR só de docs: nota datada em docs/audit/2026-09-22-release-operations.md:24-28.
- **Escopo — NÃO fazer:** Não alterar as regras de proteção; só o documento.
- **Arquivos/objetos esperados:** `docs/audit/2026-09-22-release-operations.md`.
- **Checklist de conclusão:**
  - [ ] rg -c 'Resolvido em 23/09/2026' docs/audit/2026-09-22-release-operations.md → ≥1
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário atualizado: OBS-RELEASE-01 → resolvido (E054)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E055 — Contrato do briefing: respostas que faltam na tabela e versão citada

- **Rastreio:** OBS-BRIEF-01, P-117
- **Onda / ordem:** onda 3 · depois de E001 · paralelizável com E056–E058
- **Objetivo de negócio:** quem integrar um receptor encontra todas as respostas que a rota devolve.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-BRIEF-01 (CONTRATO_BRIEFING_V1.md): Contrato de briefing completo: respostas que a rota devolve e o documento não lista. P-117 (critério 117 do plano de 23/09): Envio real do briefing no backend com idempotência e proteção contra abuso.
- **Escopo — fazer:**
  1. (OBS-BRIEF-01) PR só de docs: acrescentar as três linhas na tabela de saídas e atualizar o parágrafo de persistência de docs/CONTRATO_BRIEFING_V1.md.
  2. (P-117) PR de documentação: corrigir a versão do contrato em docs/audit/2026-09-22-briefing-structured.md e anexar o contrato vigente (docs/CONTRATO_BRIEFING_V1.md) ao receptor.
- **Escopo — NÃO fazer:** Só documentação; não mudar códigos de resposta da rota.
- **Arquivos/objetos esperados:** `docs/CONTRATO_BRIEFING_V1.md`, `docs/audit/2026-09-22-briefing-structured.md`.
- **Checklist de conclusão:**
  - [ ] `rg -c "PERSISTENCE_UNAVAILABLE" docs/CONTRATO_BRIEFING_V1.md` → ≥1
  - [ ] `rg -c "2026-09-23" docs/audit/2026-09-22-briefing-structured.md` → ≥1
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário atualizado: OBS-BRIEF-01 → resolvido (E055)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E056 — Janela de publicação: contagem dos contratos de banco

- **Rastreio:** OBS-PUBWIN-01
- **Onda / ordem:** onda 3 · depois de E001 · paralelizável com E055, E057, E058
- **Objetivo de negócio:** a evidência reproduzível cita o número atual de contratos.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-PUBWIN-01 (2026-09-22-catalog-publication-window.md): As linhas 44 e 50 dão `supabase test db --local` com 103/103 asserções em 4 arquivos (revalidação de 26/11). Desde 28/11 (PR #19) os 4 arquivos somam 120. Evidência: `docs/CONSOLE_DE_OPERACAO.md:201`.
- **Escopo — fazer:**
  1. PR só de docs: acrescentar nota datada com 120/120 em docs/audit/2026-09-22-catalog-publication-window.md:50, citando o run de banco mais recente.
- **Escopo — NÃO fazer:** Não apagar os números históricos; só acrescentar a nota datada.
- **Arquivos/objetos esperados:** `docs/audit/2026-09-22-catalog-publication-window.md`.
- **Checklist de conclusão:**
  - [ ] rg -c '120' docs/audit/2026-09-22-catalog-publication-window.md → ≥1
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário atualizado: OBS-PUBWIN-01 → resolvido (E056)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E057 — Inventário de privacidade: cookie de sessão do console

- **Rastreio:** OBS-PRIV-01
- **Onda / ordem:** onda 3 · depois de E001 · paralelizável com E055, E056, E058
- **Objetivo de negócio:** o inventário de privacidade deixa de dizer "nenhum cookie" quando há um.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-PRIV-01 (INVENTARIO_PRIVACIDADE_RUNTIME.md): A linha 7 afirma "Cookies da aplicação / nenhum" e a revisão é de 23/09. Desde novembro a aplicação cria um cookie de sessão no login do console /operacoes. Evidência: `src/app/api/operacoes/sessao/route.ts:33-36`.
- **Escopo — fazer:**
  1. PR só de docs: corrigir docs/INVENTARIO_PRIVACIDADE_RUNTIME.md (linha de cookies, linha nova do console, data da revisão).
- **Escopo — NÃO fazer:** Só documentação; não criar aviso de cookies para cookie essencial de área interna.
- **Arquivos/objetos esperados:** `docs/INVENTARIO_PRIVACIDADE_RUNTIME.md`.
- **Checklist de conclusão:**
  - [ ] rg -c 'operacoes' docs/INVENTARIO_PRIVACIDADE_RUNTIME.md → ≥1
  - [ ] rg -c '\/ nenhum +\/ não aplicável +\/ E2E consulta' docs/INVENTARIO_PRIVACIDADE_RUNTIME.md → 0
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário atualizado: OBS-PRIV-01 → resolvido (E057)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E058 — Modelo de ameaças cobre o console e a réplica

- **Rastreio:** OBS-AMEACAS-01
- **Onda / ordem:** onda 3 · depois de E001 · paralelizável com E055–E057
- **Objetivo de negócio:** os riscos do que entrou em novembro ficam escritos para o dono aprovar.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-AMEACAS-01 (MODELO_DE_AMEACAS_PREVIA.md): detalhe só no item da fonte; reconfirmar antes de mexer.
- **Escopo — fazer:**
  1. PR só de docs: linhas novas na tabela de docs/MODELO_DE_AMEACAS_PREVIA.md (console: acesso, sessão e ações; réplica: segredos e alcance; registros de execução), cada uma com controle existente e dono do gate, no mesmo nível de detalhe das linhas atuais.
- **Escopo — NÃO fazer:** Repositório público: descrever ativo, ameaça, controle e dono; não escrever roteiro de ataque nem apontar arquivo ou linha de fraqueza.
- **Arquivos/objetos esperados:** `docs/MODELO_DE_AMEACAS_PREVIA.md`.
- **Checklist de conclusão:**
  - [ ] `rg -c '/operacoes' docs/MODELO_DE_AMEACAS_PREVIA.md` → 1 ou mais
  - [ ] A tabela tem linha para o console, para a réplica diária e para os registros de execução, cada uma com controle e dono
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário: parte de OBS-AMEACAS-01 anotada (E058)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.
