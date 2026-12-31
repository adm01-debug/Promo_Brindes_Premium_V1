# Onda 5: Caminho do pedido até o comercial, privacidade e operação — E134 a E142

Objetivo: O pedido fica completo no banco, é reenviado sozinho, pode ser apagado e a operação passa a ser avisada. Leia antes as [regras globais](../PLANO_200_ETAPAS.md#4-regras-globais-de-execução); as decisões DPnn estão em [DECISOES_PENDENTES.md](../DECISOES_PENDENTES.md).

### E134 — Texto comercial da política de privacidade e testes dos dois modos

- **Rastreio:** P-147, P-116
- **Onda / ordem:** onda 5 · depois de E006 · paralelizável com E125, E127, E133
- **Objetivo de negócio:** o cliente lê quem trata os dados dele e por quanto tempo, antes de enviar.
- **Tipo:** código-front · **Risco:** R1 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** DP02
- **Contexto mínimo:** P-147 (critério 147 do plano de 23/09): Política de privacidade da versão comercial aprovada e publicada. P-116 (critério 116 do plano de 23/09): Validar o formulário de produção: dados indispensáveis, aviso de privacidade e finalidade com o comercial.
- **Escopo — fazer:**
  1. (P-147) PR: texto comercial em src/app/privacidade/page.tsx (ramo `deliveryActive`) com controlador, canal de direitos, finalidades, bases, retenção e operadores exatamente como no mapa aprovado, e uma constante de versão do aviso.
  2. (P-147) PR: tests/storefront.spec.ts cobre a página nos dois modos (prévia e entrega ativa) sem promessa que o sistema não cumpre.
  3. (P-116) PR de front: nova /privacidade com os dados aprovados e separação entre atendimento e marketing no formulário (src/components/Storefront.tsx), com teste em tests/storefront.spec.ts.
- **Escopo — NÃO fazer:** Não publicar texto comercial sem aprovação nominal; não prometer prazo, exclusão ou canal que ainda não funcionem.
- **Arquivos/objetos esperados:** `src/app/privacidade/page.tsx`, `tests/storefront.spec.ts`, `src/components/Storefront.tsx`.
- **Checklist de conclusão:**
  - [ ] rg -c "CNPJ" src/app/privacidade/page.tsx → ≥1
  - [ ] npm run test:e2e -- tests/storefront.spec.ts → passa
  - [ ] `rg -c 'A versão comercial deverá' src/app/privacidade/page.tsx` → 0
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário: parte de P-147, P-116 anotada (E134)
- **Evidência a anexar:** PR, deploy e captura do comportamento no ar · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E135 — Preencher o mapa de tratamento de dados com os fatos aprovados

- **Rastreio:** P-146, P-116, APV1-21, P-149
- **Onda / ordem:** onda 5 · depois de E001 · paralelizável com E137, E139, E140
- **Objetivo de negócio:** controlador, canal e prazo de guarda deixam de estar em branco.
- **Tipo:** coleta-evidência · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** DP02
- **Contexto mínimo:** P-146 (critério 146 do plano de 23/09): Mapa de tratamento de dados com controlador identificado, bases, retenção e operadores aprovados. APV1-21 (backlog de aproveitamento, 28/11): Retenção e pedido de exclusão de dados de contato, rastreável e com nova tentativa. P-149 (critério 149 do plano de 23/09): Atendimento a titulares: canal, responsável e pedido de teste rastreável (acesso, correção, exclusão). Relacionados: P-116.
- **Escopo — fazer:**
  1. (P-146) Coleta com pessoa nomeada (dono + responsável jurídico/privacidade): preencher os 8 campos da tabela Fatos obrigatórios, com quem aprovou e data.
  2. (P-146) PR só de docs: atualizar docs/GOVERNANCA_PRIVACIDADE_PRE_LANCAMENTO.md (tabela de fatos e mapa mínimo, incluindo GitHub Actions, Vercel e Supabase com região) e apontar o gate legal-controller para esse documento.
  3. (APV1-21) Decisão do dono (prazo, exceções, responsável) registrada em docs/GOVERNANCA_PRIVACIDADE_PRE_LANCAMENTO.md.
  4. (P-149) Coleta com pessoa nomeada: canal, titular e substituto → docs/GOVERNANCA_PRIVACIDADE_PRE_LANCAMENTO.md §Processo de direitos.
- **Escopo — NÃO fazer:** Agente não redige parecer jurídico nem inventa razão social, CNPJ, base legal ou prazo; não ligar coleta.
- **Arquivos/objetos esperados:** `docs/GOVERNANCA_PRIVACIDADE_PRE_LANCAMENTO.md`.
- **Checklist de conclusão:**
  - [ ] rg -c "\/ (Ausente/Não aprovad[ao]s?/Não avaliadas/Parcial) +\/" docs/GOVERNANCA_PRIVACIDADE_PRE_LANCAMENTO.md → 0
  - [ ] node -e "const g=require('./docs/governance/release-governance.json').requiredGates.find(x=>x.id==='legal-controller');console.log(g.state, g.evidence)" → `proven <caminho existente>`
  - [ ] supabase test db --local → contratos de anonimização e expiração passam
  - [ ] npm run test:console-operations → passa com o caso novo
  - [ ] Registro arquivado no caminho indicado, sem dado pessoal, e PR mergeada
  - [ ] Inventário atualizado: APV1-21 → resolvido (E135)
- **Evidência a anexar:** arquivo de registro sem dado pessoal e link da PR · **Rollback:** reverter a PR do registro · **Se travar:** regra 11.

### E136 — Pedido de titular de teste, do canal até a exclusão

- **Rastreio:** P-149
- **Onda / ordem:** onda 5 · depois de E120, E135 · paralelizável com E137, E139, E140
- **Objetivo de negócio:** o atendimento a um titular é exercitado antes do primeiro pedido real.
- **Tipo:** coleta-evidência · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** DP02
- **Contexto mínimo:** P-149 (critério 149 do plano de 23/09): O processo em 7 passos está só especificado. Não há canal publicado, responsável e substituto, nem teste sintético. Evidência: `docs/SUPABASE_SITE_DATABASE.md:26`.
- **Escopo — fazer:**
  1. Coleta: solicitação sintética ponta a ponta registrada em docs/audit/<AAAA-MM-DD>-direitos-teste.md; gate privacy-channel → proven.
- **Escopo — NÃO fazer:** Não conceder DELETE direto na tabela a nenhuma role; não apagar nada sem prazo aprovado; teste só com dado sintético.
- **Arquivos/objetos esperados:** `docs/audit/<data>-direitos-teste.md` (novo).
- **Checklist de conclusão:**
  - [ ] supabase test db --local → passa com os contratos de exclusão
  - [ ] ls docs/audit/*-direitos-teste.md → 1 arquivo com protocolo privado, datas de pedido e conclusão
  - [ ] node -e "const g=require('./docs/governance/release-governance.json').requiredGates.find(x=>x.id==='privacy-channel');console.log(g.state, g.evidence)" → `proven <caminho existente>`
  - [ ] Registro arquivado no caminho indicado, sem dado pessoal, e PR mergeada
  - [ ] Inventário: parte de P-149 anotada (E136)
- **Evidência a anexar:** arquivo de registro sem dado pessoal e link da PR · **Rollback:** reverter a PR do registro · **Se travar:** regra 11.

### E137 — Seleção compartilhável: decisão registrada e migration preparada

- **Rastreio:** APV1-11
- **Onda / ordem:** onda 5 · depois de E046 · paralelizável com E135, E136, E140
- **Objetivo de negócio:** o comprador poderá mandar a seleção para outra pessoa aprovar.
- **Tipo:** migration-preparo · **Risco:** R3 · **Esforço:** M · **Aprovação humana:** sim
- **Decisão pendente:** DP21
- **Contexto mínimo:** APV1-11 (backlog de aproveitamento, 28/11): Nada existe: nenhuma tabela, rota ou tela de link de seleção. Depende de migration própria e de política de exposição (prazo, revogação, limite de abuso). Evidência: `src/components/ShareCatalog.tsx`.
- **Escopo — fazer:**
  1. Decisão do dono registrada em docs/governance/release-governance.json (prazo de expiração, quem revoga).
  2. PR de preparação: migration (tabela premium_shared_selections com ids, quantidades, hash do token de leitura, hash do token de gestão, expires_at, revoked_at; RLS ligado; RPCs só para service_role) + script de volta + pgTAP de acesso negado, expiração e revogação.
- **Escopo — NÃO fazer:** Não pôr nome, contato, texto livre ou orçamento no link público; não reaproveitar migrations do V1.
- **Arquivos/objetos esperados:** `supabase/migrations/<timestamp>_<slug>.sql` (novo), `docs/governance/release-governance.json`.
- **Checklist de conclusão:**
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] `git diff --stat` da PR mostra só os arquivos desta etapa
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Teste de banco local verde e instrução de volta na PR
  - [ ] Inventário: parte de APV1-11 anotada (E137)
- **Evidência a anexar:** PR com a migration, o teste de banco e a instrução de volta · **Rollback:** fechar ou reverter a PR; nada foi aplicado no banco · **Se travar:** regra 11.

### E138 — Seleção compartilhável: aplicar a migration no banco

- **Rastreio:** APV1-11
- **Onda / ordem:** onda 5 · depois de E137 · paralelizável com nenhuma
- **Objetivo de negócio:** o banco fica pronto para o link de seleção que expira e pode ser revogado.
- **Tipo:** migration-aplicação · **Risco:** R3 · **Esforço:** P · **Aprovação humana:** sim
- **Decisão pendente:** DP21
- **Contexto mínimo:** APV1-11 (backlog de aproveitamento, 28/11): Nada existe: nenhuma tabela, rota ou tela de link de seleção. Depende de migration própria e de política de exposição (prazo, revogação, limite de abuso). Evidência: `src/components/ShareCatalog.tsx`.
- **Escopo — fazer:**
  1. Aplicar a migration no banco premium após o sim do dono.
- **Escopo — NÃO fazer:** Não pôr nome, contato, texto livre ou orçamento no link público; não reaproveitar migrations do V1.
- **Arquivos/objetos esperados:** banco da vitrine (objetos da migration preparada).
- **Checklist de conclusão:**
  - [ ] Estado anterior registrado (consulta ou leitura do painel, com data)
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] Migration aplicada pelo fluxo oficial e conferida por consulta no banco
  - [ ] Contratos de banco verdes depois da aplicação
  - [ ] Inventário: parte de APV1-11 anotada (E138)
- **Evidência a anexar:** aprovação do dono, consulta antes e depois, id da migration · **Rollback:** aplicar a instrução de volta da PR de preparo (reverter a PR não desfaz o banco) · **Se travar:** regra 11.

### E139 — Seleção compartilhável: API, tela e testes de link expirado e revogado

- **Rastreio:** APV1-11
- **Onda / ordem:** onda 5 · depois de E138 · paralelizável com E135, E136, E141
- **Objetivo de negócio:** link vencido não revela a seleção.
- **Tipo:** código-front · **Risco:** R2 · **Esforço:** G · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** APV1-11 (backlog de aproveitamento, 28/11): Nada existe: nenhuma tabela, rota ou tela de link de seleção. Depende de migration própria e de política de exposição (prazo, revogação, limite de abuso). Evidência: `src/components/ShareCatalog.tsx`.
- **Escopo — fazer:**
  1. PR de API: POST/GET/DELETE em src/app/api/selecoes com limite de tentativas e revalidação da publicação ao abrir.
  2. PR de tela: botão 'Compartilhar seleção' em Storefront.tsx e página de leitura com item retirado marcado como indisponível.
  3. PR de teste de navegador: link expirado e revogado não revelam a seleção.
- **Escopo — NÃO fazer:** Não pôr nome, contato, texto livre ou orçamento no link público; não reaproveitar migrations do V1.
- **Arquivos/objetos esperados:** `src/components/Storefront.tsx`.
- **Checklist de conclusão:**
  - [ ] supabase test db --local → contratos de expiração/revogação passam
  - [ ] curl do link revogado → 404/410 sem corpo de seleção
  - [ ] rg -c 'email/company/message' na resposta pública do link → 0
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Deploy de produção confirmado (status da Vercel no commit: sucesso)
  - [ ] Comportamento verificado no ar (resposta ou captura, com data)
  - [ ] Inventário atualizado: APV1-11 → resolvido (E139)
- **Evidência a anexar:** PR, deploy e captura do comportamento no ar · **Rollback:** reverter a PR (a Vercel republica a anterior) · **Se travar:** regra 11.

### E140 — Registrar o contrato do receptor comercial escolhido

- **Rastreio:** P-133, OBS-CONSOLE-06, APV1-15
- **Onda / ordem:** onda 5 · depois de E001 · paralelizável com E135–E137
- **Objetivo de negócio:** fica escrito para onde os pedidos vão e o que o destino precisa responder.
- **Tipo:** coleta-evidência · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** DP01
- **Contexto mínimo:** P-133 (critério 133 do plano de 23/09): Payload de passagem ao comercial consumível sem reler texto livre, com receptor real. OBS-CONSOLE-06 (CONSOLE_DE_OPERACAO.md): Envio e reenvio de lead ao comercial dependem do receptor homologado. APV1-15 (backlog de aproveitamento, 28/11): Confirmação confiável de recebimento: protocolo salvo distinto de oportunidade entregue.
- **Escopo — fazer:**
  1. (P-133) Com o receptor escolhido: registrar em docs/CONTRATO_BRIEFING_V1.md o contrato do receptor (host, validação de `X-Promo-Signature`, resposta `{accepted,protocol}`, consulta por protocolo) e homologar pela matriz de P-184.
  2. (OBS-CONSOLE-06) Evidência externa: contrato do receptor (URL HTTPS, segredo, resposta com protocolo) aprovado pelo responsável comercial, registrado em docs/CONTRATO_BRIEFING_V1.md e em evidence do gate approved-crm-receiver.
  3. (APV1-15) Coleta de evidência com a coordenação comercial (nome e substituto a registrar): sistema receptor, endereço de staging e dono dos pedidos.
- **Escopo — NÃO fazer:** O receptor nunca aponta para doufsxqlfjyuvxuezpln; não ligar BRIEFING_DELIVERY_ENABLED em produção; sem upload nem variantes.
- **Arquivos/objetos esperados:** `docs/CONTRATO_BRIEFING_V1.md`.
- **Checklist de conclusão:**
  - [ ] supabase test db --local → passa com o contrato novo do payload
  - [ ] select column_name from information_schema.columns where table_schema='public' and table_name='premium_briefings' and column_name in ('commercial_payload','contact_phone'); → ≥1 linha
  - [ ] npm run check:governance → passa com approved-crm-receiver com evidence preenchido
  - [ ] Registro arquivado no caminho indicado, sem dado pessoal, e PR mergeada
  - [ ] Inventário atualizado: P-133, OBS-CONSOLE-06 → resolvido (E140)
- **Evidência a anexar:** arquivo de registro sem dado pessoal e link da PR · **Rollback:** reverter a PR do registro · **Se travar:** regra 11.

### E141 — Registrar a regra de conversão em orçamento e os papéis de atribuição

- **Rastreio:** P-136, P-135
- **Onda / ordem:** onda 5 · depois de E140 · paralelizável com E139
- **Objetivo de negócio:** fica decidido quem transforma o pedido em orçamento.
- **Tipo:** coleta-evidência · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** DP01
- **Contexto mínimo:** P-136 (critério 136 do plano de 23/09): Converter o pedido em orçamento pelas funções transacionais do sistema comercial. P-135 (critério 135 do plano de 23/09): Atribuição de vendedor por rodízio, com fila da coordenação, ausência e redistribuição rastreáveis.
- **Escopo — fazer:**
  1. (P-136) Registrar a decisão em docs/DECISOES_PRODUTO_OPERACAO_2026-09-23.md (seção nova, com data).
  2. (P-135) Coleta com pessoa nomeada (dono/coordenação comercial): lista de vendedores ativos, titular e substituto, mantida no CRM; no repositório público registrar só data, papéis e quem aprovou, em docs/OPERACAO_COMERCIAL_E_SLA.md.
- **Escopo — NÃO fazer:** Nenhuma escrita da vitrine no banco doufsxqlfjyuvxuezpln; o navegador nunca envia preço ou desconto.
- **Arquivos/objetos esperados:** `docs/DECISOES_PRODUTO_OPERACAO_2026-09-23.md`, `docs/OPERACAO_COMERCIAL_E_SLA.md`.
- **Checklist de conclusão:**
  - [ ] rg -c "orçamento transacional" docs/DECISOES_PRODUTO_OPERACAO_2026-09-23.md → ≥1
  - [ ] Se automática: ls docs/audit/*-quote-atomicidade.md → 1 arquivo com o cenário de falha parcial
  - [ ] Registro arquivado no caminho indicado, sem dado pessoal, e PR mergeada
  - [ ] Inventário atualizado: P-136 → resolvido (E141)
- **Evidência a anexar:** arquivo de registro sem dado pessoal e link da PR · **Rollback:** reverter a PR do registro · **Se travar:** regra 11.

### E142 — Verificação da onda 5: pedido de teste percorre o caminho fora de produção

- **Rastreio:** P-139, APV1-21, OBS-SLA-01
- **Onda / ordem:** onda 5 · depois de E112, E117, E120 · paralelizável com nenhuma
- **Objetivo de negócio:** o dono vê um pedido de teste ser gravado, qualificado, reenviado e apagado.
- **Tipo:** verificação · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** nenhuma
- **Contexto mínimo:** os IDs e as evidências estão nas etapas desta onda.
- **Escopo — fazer:**
  1. Com a entrega ainda desligada em produção, executar no banco local do CI ou na homologação: gravar um pedido sintético, qualificar com motivo, forçar falha de entrega contra o receptor simulado, ver a nova tentativa e apagar pelo protocolo.
- **Escopo — NÃO fazer:** Não corrigir o que reprovar: reabrir a etapa de origem.
- **Arquivos/objetos esperados:** `docs/plano-execucao-2026-12-25/EXECUCAO.md`.
- **Checklist de conclusão:**
  - [ ] Run de "Isolated database contracts" na main = success com os contratos novos
  - [ ] `select count(*) from public.premium_briefings;` em produção → mesmo valor da E105
  - [ ] Resultado registrado em `EXECUCAO.md` + decisão de fluxo (seguir / reabrir a etapa de origem)
- **Evidência a anexar:** saída das leituras, com data · **Rollback:** não se aplica (só leitura) · **Se travar:** regra 11.
