# Onda 5: Caminho do pedido até o comercial, privacidade e operação — E124 a E133

Objetivo: O pedido fica completo no banco, é reenviado sozinho, pode ser apagado e a operação passa a ser avisada. Leia antes as [regras globais](../PLANO_200_ETAPAS.md#4-regras-globais-de-execução); as decisões DPnn estão em [DECISOES_PENDENTES.md](../DECISOES_PENDENTES.md).

### E124 — Rota de saúde do site

- **Rastreio:** OBS-OBSERV-01
- **Onda / ordem:** onda 5 · depois de E006 · paralelizável com E114, E121, E123
- **Objetivo de negócio:** um monitor consegue saber se o site e a réplica estão vivos.
- **Tipo:** código-servidor · **Risco:** R2 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-OBSERV-01 (OBSERVABILIDADE_E_ALERTAS.md): Nenhum dos 9 alertas do catálogo está ligado: não há provedor de monitoramento, canal de plantão nem rota de saúde; só /api/catalog registra falha. Evidência: `src/app/api/catalog/route.ts:191`.
- **Escopo — fazer:**
  1. PR: rota src/app/api/health/route.ts (banco responde; idade do último sucesso em premium_catalog_sync_state; 503 acima de 36 h), sem segredo nem contagem de pedidos; caso em tests/public-api.spec.ts.
- **Escopo — NÃO fazer:** Registros sem nome, e-mail, telefone, IP ou conteúdo do pedido; nenhum SDK de terceiros no navegador; nada de custo novo sem o sim do dono.
- **Arquivos/objetos esperados:** `tests/public-api.spec.ts`, `src/app/api/health/route.ts` (novo).
- **Checklist de conclusão:**
  - [ ] `curl -s -o /dev/null -w "%{http_code}" https://<alias>/api/health` → 200 (503 se a réplica passar de 36 h sem sucesso)
  - [ ] Resposta sem segredo nem contagem de pedidos
  - [ ] Checks verdes; PR mergeada; deploy confirmado
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário: parte de OBS-OBSERV-01 anotada (E124)
- **Evidência a anexar:** PR, deploy e resposta real da rota · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E125 — Registro estruturado de falha nas rotas de pedido e do console

- **Rastreio:** OBS-OBSERV-01
- **Onda / ordem:** onda 5 · depois de E124 · paralelizável com E127, E133, E134
- **Objetivo de negócio:** falha de pedido deixa de acontecer sem rastro.
- **Tipo:** código-servidor · **Risco:** R2 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** OBS-OBSERV-01 (OBSERVABILIDADE_E_ALERTAS.md): Nenhum dos 9 alertas do catálogo está ligado: não há provedor de monitoramento, canal de plantão nem rota de saúde; só /api/catalog registra falha. Evidência: `src/app/api/catalog/route.ts:191`.
- **Escopo — fazer:**
  1. PR: registro estruturado de falha (evento, status, duração, identificador) em src/app/api/briefings/route.ts e src/app/api/operacoes/*/route.ts no formato de src/app/api/catalog/route.ts:191-200, sem contato.
- **Escopo — NÃO fazer:** Não registrar contato, texto livre, token nem protocolo completo.
- **Arquivos/objetos esperados:** `src/app/api/briefings/route.ts`, `src/app/api/catalog/route.ts`.
- **Checklist de conclusão:**
  - [ ] rg -c 'console\.error' src/app/api/briefings/route.ts → ≥1
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário: parte de OBS-OBSERV-01 anotada (E125)
- **Evidência a anexar:** PR, deploy e resposta real da rota · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E126 — Ligar o monitor e o canal de plantão e provar um alerta

- **Rastreio:** OBS-OBSERV-01, APV1-25
- **Onda / ordem:** onda 5 · depois de E013, E124 · paralelizável com nenhuma
- **Objetivo de negócio:** os alertas definidos em documento passam a chegar a alguém.
- **Tipo:** config-painel · **Risco:** R3 · **Esforço:** P · **Aprovação humana:** sim
- **Decisão pendente:** DP05
- **Contexto mínimo:** OBS-OBSERV-01 (OBSERVABILIDADE_E_ALERTAS.md): Nenhum dos 9 alertas do catálogo está ligado: não há provedor de monitoramento, canal de plantão nem rota de saúde; só /api/catalog registra falha. Evidência: `src/app/api/catalog/route.ts:191`. Relacionados: APV1-25.
- **Escopo — fazer:**
  1. Com a decisão do canal: configurar o monitor externo e o destinatário; provocar uma falha controlada fora de produção e registrar em docs/audit/<AAAA-MM-DD>-alertas-ensaio.md.
- **Escopo — NÃO fazer:** Registros sem nome, e-mail, telefone, IP ou conteúdo do pedido; nenhum SDK de terceiros no navegador; nada de custo novo sem o sim do dono.
- **Arquivos/objetos esperados:** painel do serviço (sem arquivo de código), `docs/audit/<data>-alertas-ensaio.md` (novo).
- **Checklist de conclusão:**
  - [ ] Estado anterior registrado (consulta ou leitura do painel, com data)
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] rg -c 'failure\(\)' .github/workflows/catalog-source-guard.yml → ≥1
  - [ ] curl -s -o /dev/null -w '%{http_code}' https://<alias>/api/health → 200 (503 com a réplica parada há mais de 36 h)
  - [ ] rg -c 'console\.error' src/app/api/briefings/route.ts → ≥1
  - [ ] Ajuste lido depois de aplicado, com data (segredo: só o nome)
  - [ ] Inventário atualizado: APV1-25, OBS-OBSERV-01 → resolvido (E126)
- **Evidência a anexar:** aprovação do dono e leitura antes e depois, sem valor de segredo · **Rollback:** voltar ao valor anterior registrado antes do ajuste · **Se travar:** regra 11.

### E127 — Migrations pelo projeto vinculado, sem senha na linha de comando

- **Rastreio:** OBS-DB-02
- **Onda / ordem:** onda 5 · depois de E002 · paralelizável com E125, E133, E134
- **Objetivo de negócio:** aplicar mudança no banco deixa de ser um procedimento manual sujeito a erro.
- **Tipo:** script · **Risco:** R3 · **Esforço:** P · **Aprovação humana:** sim
- **Decisão pendente:** DP23
- **Contexto mínimo:** OBS-DB-02 (SUPABASE_SITE_DATABASE.md): O vínculo de gestão da CLI ficou pendente em setembro (a conta recebeu 403). As três últimas migrations foram aplicadas por psql direto, com o registro gravado à mão, e o script (…). Evidência: `docs/SUPABASE_SITE_DATABASE.md:11`.
- **Escopo — fazer:**
  1. Só leitura: `select count(*) from supabase_migrations.schema_migrations;` → 16 (igual a `ls supabase/migrations / wc -l`).
  2. Coleta com pessoa nomeada (dono da organização no Supabase): conceder o acesso ou o token.
  3. PR: scripts/push-site-migrations.mjs passa a usar o projeto vinculado, com a senha só em variável de ambiente; atualizar docs/SUPABASE_SITE_DATABASE.md:11.
  4. Verificação: `npm run db:migrate -- --dry-run` sem migration pendente; registrar a saída em docs/audit/<AAAA-MM-DD>-cli-vinculo.md.
- **Escopo — NÃO fazer:** Nunca vincular a CLI à origem; nenhuma senha ou token em arquivo versionado.
- **Arquivos/objetos esperados:** `scripts/push-site-migrations.mjs`, `docs/audit/<data>-cli-vinculo.md` (novo).
- **Checklist de conclusão:**
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] rg -c -- '--db-url' scripts/push-site-migrations.mjs → 0
  - [ ] rg -c 'continua pendente' docs/SUPABASE_SITE_DATABASE.md → 0
  - [ ] ls docs/audit/*-cli-vinculo.md → 1 arquivo com o dry-run sem pendências
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Execução real com saída anexada (comando ou run)
  - [ ] Inventário atualizado: OBS-DB-02 → resolvido (E127)
- **Evidência a anexar:** link da PR e saída da execução real · **Rollback:** reverter a PR; a próxima execução usa a versão anterior · **Se travar:** regra 11.

### E128 — Conferir no painel o plano de backup do banco da vitrine

- **Rastreio:** OBS-DBHARD-01
- **Onda / ordem:** onda 5 · depois de E002 · paralelizável com nenhuma
- **Objetivo de negócio:** sabe-se se dá para recuperar os dados antes de começar a coletar contatos.
- **Tipo:** verificação · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** DP22
- **Contexto mínimo:** OBS-DBHARD-01 (2026-09-22-database-hardening.md): Backup, recuperação pontual, restrições de rede e uma restauração real nunca foram demonstrados; dependem da configuração do projeto no Supabase, sem acesso hoje. Evidência: `docs/audit/2026-09-22-database-hardening.md:50`.
- **Escopo — fazer:**
  1. Só leitura: `select 'catalogo', count(*) from public.premium_catalog_items union all select 'briefings', count(*) from public.premium_briefings union all select 'limites', count(*) from public.premium_briefing_rate_limits;` → catalogo = 8; anotar os demais.
  2. Verificação no painel do Supabase por pessoa com acesso: plano, backups diários disponíveis, recuperação pontual ligada ou não, restrições de rede.
- **Escopo — NÃO fazer:** Não corrigir nada nesta etapa; só ler e registrar.
- **Arquivos/objetos esperados:** `docs/plano-execucao-2026-12-25/EXECUCAO.md`.
- **Checklist de conclusão:**
  - [ ] docs/audit/<data>-backup-restauracao.md registra plano, backups disponíveis e se há recuperação pontual
  - [ ] Resultado registrado em `EXECUCAO.md` + decisão de fluxo (seguir / reabrir a etapa de origem)
  - [ ] Inventário: parte de OBS-DBHARD-01 anotada (E128)
- **Evidência a anexar:** saída das leituras, com data · **Rollback:** não se aplica (só leitura) · **Se travar:** regra 11.

### E129 — Ensaiar a restauração do backup em projeto temporário

- **Rastreio:** OBS-DBHARD-01
- **Onda / ordem:** onda 5 · depois de E128 · paralelizável com nenhuma
- **Objetivo de negócio:** fica provado que o backup funciona.
- **Tipo:** config-painel · **Risco:** R3 · **Esforço:** M · **Aprovação humana:** sim
- **Decisão pendente:** DP22
- **Contexto mínimo:** OBS-DBHARD-01 (2026-09-22-database-hardening.md): Backup, recuperação pontual, restrições de rede e uma restauração real nunca foram demonstrados; dependem da configuração do projeto no Supabase, sem acesso hoje. Evidência: `docs/audit/2026-09-22-database-hardening.md:50`.
- **Escopo — fazer:**
  1. Com o sim do dono: restaurar o backup mais recente num projeto temporário, comparar as contagens das 5 tabelas, anotar duração e perda, apagar o temporário.
  2. PR só de docs: docs/audit/<AAAA-MM-DD>-backup-restauracao.md e seção de recuperação em docs/SUPABASE_SITE_DATABASE.md.
- **Escopo — NÃO fazer:** Nunca restaurar por cima do projeto de produção; nada de plano pago sem o sim do dono.
- **Arquivos/objetos esperados:** painel do serviço (sem arquivo de código), `docs/SUPABASE_SITE_DATABASE.md`, `docs/audit/<data>-backup-restauracao.md` (novo).
- **Checklist de conclusão:**
  - [ ] Estado anterior registrado (consulta ou leitura do painel, com data)
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] ls docs/audit/*-backup-restauracao.md → 1 arquivo com data, duração e contagem das 5 tabelas antes e depois
  - [ ] rg -c 'Restauração' docs/SUPABASE_SITE_DATABASE.md → ≥1
  - [ ] Ajuste lido depois de aplicado, com data (segredo: só o nome)
  - [ ] Inventário atualizado: OBS-DBHARD-01 → resolvido (E129)
- **Evidência a anexar:** aprovação do dono e leitura antes e depois, sem valor de segredo · **Rollback:** voltar ao valor anterior registrado antes do ajuste · **Se travar:** regra 11.

### E130 — Inventariar só os nomes das variáveis do projeto na Vercel

- **Rastreio:** OBS-RELEASE-02, P-143
- **Onda / ordem:** onda 5 · depois de E002 · paralelizável com nenhuma
- **Objetivo de negócio:** sabe-se quais configurações antigas ainda existem em produção.
- **Tipo:** verificação · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** DP23
- **Contexto mínimo:** OBS-RELEASE-02 (2026-09-22-release-operations.md): detalhe só no item da fonte; reconfirmar antes de mexer. Relacionados: P-143.
- **Escopo — fazer:**
  1. Só leitura: listar apenas os NOMES das variáveis de production e preview e comparar com os nomes lidos pelo código.
  2. PR só de docs: docs/audit/<AAAA-MM-DD>-vercel-variaveis.md (só nomes), nota datada nos dois documentos e ajuste do critério 143 no plano.
- **Escopo — NÃO fazer:** Nunca imprimir, copiar ou registrar valor de variável.
- **Arquivos/objetos esperados:** `docs/audit/<data>-vercel-variaveis.md` (novo).
- **Checklist de conclusão:**
  - [ ] `ls docs/audit/*-vercel-variaveis.md` → 1 arquivo só com nomes, sem nenhum valor
  - [ ] Resultado registrado em `EXECUCAO.md` + decisão de fluxo (seguir / reabrir a etapa de origem)
  - [ ] Inventário atualizado: P-143 → resolvido (E130)
- **Evidência a anexar:** saída das leituras, com data · **Rollback:** não se aplica (só leitura) · **Se travar:** regra 11.

### E131 — Remover da Vercel as variáveis que o código não lê

- **Rastreio:** OBS-RELEASE-02
- **Onda / ordem:** onda 5 · depois de E130 · paralelizável com nenhuma
- **Objetivo de negócio:** produção deixa de carregar configuração sem uso.
- **Tipo:** config-painel · **Risco:** R3 · **Esforço:** P · **Aprovação humana:** sim
- **Decisão pendente:** DP23
- **Contexto mínimo:** OBS-RELEASE-02 (2026-09-22-release-operations.md): detalhe só no item da fonte; reconfirmar antes de mexer.
- **Escopo — fazer:**
  1. Com o sim do dono, pessoa com acesso remove as que o código não lê (ou desconecta a integração que as recria), publica de novo e confere /api/catalog.
- **Escopo — NÃO fazer:** Não remover variável que o código lê; nunca registrar valor.
- **Arquivos/objetos esperados:** painel do serviço (sem arquivo de código).
- **Checklist de conclusão:**
  - [ ] Estado anterior registrado (consulta ou leitura do painel, com data)
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] Lista anterior de nomes registrada antes da remoção
  - [ ] `curl -s -o /dev/null -w "%{http_code}" "https://<alias>/api/catalog?pageSize=1"` → 200 depois de publicar de novo
  - [ ] Ajuste lido depois de aplicado, com data (segredo: só o nome)
  - [ ] Inventário atualizado: OBS-RELEASE-02 → resolvido (E131)
- **Evidência a anexar:** aprovação do dono e leitura antes e depois, sem valor de segredo · **Rollback:** voltar ao valor anterior registrado antes do ajuste · **Se travar:** regra 11.

### E132 — Ensaiar a volta para a versão anterior em produção

- **Rastreio:** P-192
- **Onda / ordem:** onda 5 · depois de E008, E101 · paralelizável com nenhuma
- **Objetivo de negócio:** fica provado que dá para desfazer uma publicação ruim.
- **Tipo:** config-painel · **Risco:** R3 · **Esforço:** P · **Aprovação humana:** sim
- **Decisão pendente:** DP23
- **Contexto mínimo:** P-192 (critério 192 do plano de 23/09): Nunca se ensaiou voltar a uma versão anterior e não há responsável nomeado. O roteiro de 22/09 cita como alvos de volta os commits 629594c e 41f2af9, anteriores às 4 migrations e (…). Evidência: `docs/audit/2026-09-22-release-operations.md:44`.
- **Escopo — fazer:**
  1. Só leitura: identificar os 2 últimos deployments de produção prontos (330c7aa e o anterior) e seus IDs.
  2. Com o sim do dono e pessoa com acesso: `vercel rollback <deployment>` para o anterior, smoke do passo 5 do roteiro (home, catálogo, IDs sem cache, briefing desativado, robots, sitemap, CSP, sem 5xx) e retorno a 330c7aa.
  3. Registrar em docs/audit/<AAAA-MM-DD>-rollback-ensaio.md (IDs, horários, duração, smoke) e mudar o gate rollback-rehearsal; Atualizar status/audit do critério 192 em src/lib/plan.json e regenerar docs/PLANO_200_ETAPAS.md/.csv com `node scripts/generate-plan.mjs` (1 PR só de plano).
- **Escopo — NÃO fazer:** Não reverter migration; não ligar a entrega de pedidos; não executar sem o responsável acompanhando.
- **Arquivos/objetos esperados:** painel do serviço (sem arquivo de código), `src/lib/plan.json`, `docs/PLANO_200_ETAPAS.md`.
- **Checklist de conclusão:**
  - [ ] Estado anterior registrado (consulta ou leitura do painel, com data)
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] ls docs/audit/*-rollback-ensaio.md → 1 arquivo com 2 IDs de deployment, duração e smoke aprovado
  - [ ] rg -c "330c7aa" docs/audit/*-rollback-ensaio.md → ≥1
  - [ ] node -e "const g=require('./docs/governance/release-governance.json').requiredGates.find(x=>x.id==='rollback-rehearsal');console.log(g.state, g.evidence)" → `proven <caminho existente>`
  - [ ] Ajuste lido depois de aplicado, com data (segredo: só o nome)
  - [ ] Inventário atualizado: P-192 → resolvido (E132)
- **Evidência a anexar:** aprovação do dono e leitura antes e depois, sem valor de segredo · **Rollback:** voltar ao valor anterior registrado antes do ajuste · **Se travar:** regra 11.

### E133 — Revisão de segurança antes da abertura, com riscos aceitos pelo dono

- **Rastreio:** P-150, OBS-AMEACAS-01
- **Onda / ordem:** onda 5 · depois de E058, E129 · paralelizável com E125, E127, E134
- **Objetivo de negócio:** os riscos que sobram ficam aceitos por escrito antes de receber cliente.
- **Tipo:** coleta-evidência · **Risco:** R0 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** DP37
- **Contexto mínimo:** P-150 (critério 150 do plano de 23/09): detalhe só no item da fonte; reconfirmar antes de mexer. OBS-AMEACAS-01 (MODELO_DE_AMEACAS_PREVIA.md): detalhe só no item da fonte; reconfirmar antes de mexer.
- **Escopo — fazer:**
  1. (P-150) Depois de OBS-AMEACAS-01 e OBS-DBHARD-01: PR só de docs com docs/audit/<AAAA-MM-DD>-revisao-seguranca-abertura.md (dependências, cabeçalhos, acesso ao console, logs, recuperação, riscos aceitos com dono).
  2. (OBS-AMEACAS-01) Coleta com pessoa nomeada: aprovação dos riscos residuais registrada em docs/audit/<AAAA-MM-DD>-riscos-residuais.md.
- **Escopo — NÃO fazer:** Repositório público: registrar risco, controle e dono; nenhum roteiro de exploração.
- **Arquivos/objetos esperados:** `docs/audit/<data>-revisao-seguranca-abertura.md` (novo), `docs/audit/<data>-riscos-residuais.md` (novo).
- **Checklist de conclusão:**
  - [ ] `ls docs/audit/*-revisao-seguranca-abertura.md` → 1 arquivo com dependências, cabeçalhos, acesso ao console, registros e recuperação
  - [ ] `ls docs/audit/*-riscos-residuais.md` → 1 arquivo com aprovador (papel) e data
  - [ ] Registro arquivado no caminho indicado, sem dado pessoal, e PR mergeada
  - [ ] Inventário atualizado: P-150, OBS-AMEACAS-01 → resolvido (E133)
- **Evidência a anexar:** arquivo de registro sem dado pessoal e link da PR · **Rollback:** reverter a PR do registro · **Se travar:** regra 11.
