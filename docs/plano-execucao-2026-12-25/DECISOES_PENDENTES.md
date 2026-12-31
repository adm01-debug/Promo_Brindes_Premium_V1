# Decisões pendentes do dono — Promo Brindes Premium V1

Parte do [plano de 200 etapas](PLANO_200_ETAPAS.md). Responda pelo número, por exemplo "DP01 A, DP02 A". Sem resposta, vale a última linha de cada decisão. O prefixo DP evita confusão com as decisões D01 a D08 que o repositório já registra em `docs/governance/release-governance.json` (23/09/2026): DP28 a DP34 perguntam se alguma delas deve ser reaberta, e a recomendação é manter todas.

### DP01 — Qual sistema recebe os pedidos do site e quem responde por eles?

- **Itens afetados:** P-117, P-118, P-133, P-135, P-136, APV1-15, OBS-CONSOLE-06
- **Opções:**
  - (A) Receptor fino próprio, com assinatura, que cria o negócio no CRM já usado pelo comercial: 1 a 2 semanas de trabalho, sem custo novo de ferramenta; risco baixo de duplicar negócio.
  - (B) Pedido chega só por e-mail ou fica só no console do site: pronto em dias, mas sem dono por pedido, sem conciliação e com redigitação pelo vendedor.
- **Recomendação:** (A), com conversão em orçamento manual no piloto. Sem receptor, nenhum pedido do site chega ao comercial.
- **Etapas bloqueadas:** E114, E140, E141, E180, E185, E187 (outras 2 dependem delas)
- **Se não houver resposta:** manter o envio desligado (briefing só baixável); executar só as etapas que não dependem do destino (E105 a E113, E115 a E117).

### DP02 — Qual empresa é a controladora dos dados, qual o canal do titular e por quanto tempo guardar um pedido?

- **Itens afetados:** P-116, P-146, P-147, P-149, APV1-21, OBS-ARQ-03
- **Opções:**
  - (A) Definir agora: CNPJ controlador, e-mail dedicado com titular e substituto, guarda de 12 meses para pedido não convertido. Custo: uma conversa com o jurídico; libera 3 dos 13 requisitos de lançamento.
  - (B) Adiar: nada de contato de cliente pode ser coletado; o briefing continua só baixável.
- **Recomendação:** (A). É o que mais destrava: sem isso a coleta não pode ser ligada mesmo com tudo pronto.
- **Etapas bloqueadas:** E118–E122, E134–E136, E188 (e mais 1 que depende delas)
- **Se não houver resposta:** manter D06 (sem coleta); preparar as migrations e telas sem aplicar (E118, E121) e deixar E119, E120, E122, E134 a E136 e E188 bloqueadas.

### DP03 — Criar um ambiente de homologação com banco próprio e definir o domínio comercial?

- **Itens afetados:** P-191, P-130, P-144, P-169, P-184, APV1-31, P-154
- **Opções:**
  - (A) Sim: segundo projeto de banco e ambiente na Vercel (pode ter custo mensal; confirmar o valor antes) e domínio próprio. Permite pilotos e testes de carga sem risco para a produção.
  - (B) Não: pilotos e testes de integração não acontecem; 4 requisitos de lançamento ficam bloqueados.
- **Recomendação:** (A), aprovando o custo antes. O domínio pode ser informado depois; a homologação é o que destrava.
- **Etapas bloqueadas:** E008, E177–E182, E189 (outras 7 dependem delas)
- **Se não houver resposta:** executar só E177 (código aceita homologação) e manter E178 a E184 e E189 bloqueadas.

### DP04 — Réplica do catálogo parada: corrigir o cadastro de produtos, ajustar a regra de conferência ou trocar a peça?

- **Itens afetados:** OBS-REPLICA-01, OBS-OBSERV-02, P-42, OBS-FLUXO-04
- **Opções:**
  - (A) Corrigir o cadastro no sistema de gestão (outro sistema; a vitrine só lê): certo quando o dado está errado lá.
  - (B) Ajustar a regra de conferência deste site: só se o valor for legítimo (por exemplo, um material a mais).
  - (C) Retirar ou trocar a peça: quando saiu de linha. Exige aceitar a vitrine com menos de 8 peças por um tempo (6 a 8).
- **Recomendação:** decidir depois da E004, que diz qual peça e qual campo. Por padrão (A); (C) se a peça saiu de linha, aceitando 6 a 8 peças.
- **Etapas bloqueadas:** E010, E015 (outras 9 dependem delas)
- **Se não houver resposta:** a réplica continua parada; executar E009 (mensagem clara) e E012/E013 (aviso) mesmo assim.

### DP05 — Para onde vai o aviso de falha e quem recebe?

- **Itens afetados:** OBS-REPLICA-02, APV1-25, OBS-OBSERV-01
- **Opções:**
  - (A) Aviso automático no próprio GitHub mais e-mail do responsável: sem custo, pronto em 1 dia.
  - (B) Monitor externo com plantão: mais completo, pode ter custo mensal.
- **Recomendação:** (A) agora; (B) só perto do lançamento comercial.
- **Etapas bloqueadas:** E012, E013, E126 (e mais 1 que depende delas)
- **Se não houver resposta:** executar (A) com o dono como destinatário único.

### DP06 — Fechar as 3 PRs de resgate duplicadas e as 13 originais depois de reaplicadas? O que fazer com a PR #37?

- **Itens afetados:** OBS-PRS-01
- **Opções:**
  - (A) Fechar #34, #35 e #36 já (tudo o que têm está nas PRs #22 a #26) e fechar cada original quando a PR nova equivalente entrar. A PR #37 é o relatório da auditoria técnica de 25/12, de outro trabalho: fica para o dono decidir lá.
  - (B) Manter todas abertas: a fila segue com 17 PRs vermelhas e conflitos cruzados.
- **Recomendação:** (A).
- **Etapas bloqueadas:** E025, E042
- **Se não houver resposta:** não fechar nada; reaplicar o conteúdo em PRs novas mesmo assim e listar as antigas no relatório.

### DP07 — Aceitar uma reexecução automática dos testes de navegador na verificação?

- **Itens afetados:** OBS-PRS-30, P-185
- **Opções:**
  - (A) Sim, uma vez, listando no relatório os testes que precisaram repetir: evita travar por falha passageira.
  - (B) Não: qualquer falha passageira reprova a PR, como hoje.
- **Recomendação:** (A), só depois da E006.
- **Etapas bloqueadas:** E019 (e mais 1 que depende delas)
- **Se não houver resposta:** manter como está (B) e marcar E019 como bloqueada.

### DP08 — Na seleção, qual o padrão quando o cliente não marca nada: todas as peças somam ou só a primeira?

- **Itens afetados:** APV1-13
- **Opções:**
  - (A) Todas somam como compra até o cliente marcar uma como alternativa: não muda o comportamento atual.
  - (B) Primeira peça principal e as demais alternativas (como a PR #26 fez): muda o total sem o cliente pedir.
- **Recomendação:** (A).
- **Etapas bloqueadas:** E034, E035
- **Se não houver resposta:** não aterrissar a PR #26 (E034 e E035 bloqueadas).

### DP09 — Salvar o rascunho do briefing no navegador do cliente? Por quanto tempo e com quais campos?

- **Itens afetados:** APV1-14, OBS-PRIV-01
- **Opções:**
  - (A) Sim, por 7 dias, sem dados de contato e sem o texto livre, com aviso na tela e a página de privacidade atualizada.
  - (B) Não: o rascunho continua só enquanto a aba está aberta.
- **Recomendação:** (A).
- **Etapas bloqueadas:** E036
- **Se não houver resposta:** manter (B) e marcar E036 como bloqueada.

### DP10 — No celular, esconder a foto do topo da home para o primeiro produto aparecer antes?

- **Itens afetados:** APV1-27
- **Opções:**
  - (A) Manter a foto em altura menor e aproximar a contagem e o primeiro produto.
  - (B) Esconder a foto no celular (como a PR #27 fez): produto aparece antes, a marca perde presença.
- **Recomendação:** (A).
- **Etapas bloqueadas:** E039
- **Se não houver resposta:** executar (A).

### DP11 — A aprovação de 25/11 das 8 fichas vale como revisão comercial? E o que fazer com "aprovado" sem licença de imagem?

- **Itens afetados:** OBS-EDIT-01, OBS-EDIT-02, P-187
- **Opções:**
  - (A) Manter "aprovado" como aprovação editorial e separar dois estados novos (direitos e comercial), ambos pendentes até haver prova.
  - (B) Voltar as 8 fichas para pendente até haver licença.
- **Recomendação:** (A): preserva o fato de 25/11 e impede que "aprovado" seja lido como "liberado para lançamento".
- **Etapas bloqueadas:** E061, E077, E173 (outras 2 dependem delas)
- **Se não houver resposta:** corrigir só os textos (E061) e manter os dois requisitos de lançamento bloqueados.

### DP12 — Como obter os direitos das fotos: autorização dos fornecedores ou fotos próprias?

- **Itens afetados:** P-49, APV1-02, P-93, APV1-07, OBS-AUDINT-02
- **Opções:**
  - (A) Pedir por escrito a autorização de uso aos três fornecedores das 8 fotos: sem custo, depende de resposta.
  - (B) Fotografar as peças: custo de produção, resolve também a galeria de detalhes.
- **Recomendação:** (A) agora; (B) para as 3 peças mais pedidas quando houver verba.
- **Etapas bloqueadas:** E154, E155, E167, E168
- **Se não houver resposta:** manter o requisito de direitos bloqueado; E154 só registra o que existir; E155, E167 e E168 bloqueadas.

### DP13 — Enquanto a ficha do fornecedor não chega, o caderno 08255 mostra "Material: A confirmar"?

- **Itens afetados:** P-43
- **Opções:**
  - (A) Sim: a ficha deixa de afirmar dois materiais diferentes.
  - (B) Não: continua mostrando o que vem do cadastro.
- **Recomendação:** (A).
- **Etapas bloqueadas:** E082
- **Se não houver resposta:** não alterar (E082 bloqueada).

### DP14 — Quem manda em cada campo da ficha técnica: o cadastro de gestão ou o console do site?

- **Itens afetados:** OBS-CONSOLE-01, P-44, P-95
- **Opções:**
  - (A) Material, medidas e peso vêm do cadastro (só leitura no console); embalagem e itens inclusos são do site, preenchidos no console.
  - (B) Tudo do cadastro: exige criar os campos de embalagem e itens inclusos no sistema de gestão.
- **Recomendação:** (A).
- **Etapas bloqueadas:** E016, E017, E083, E085, E086 (e mais 1 que depende delas)
- **Se não houver resposta:** executar só E016 (a réplica para de apagar a embalagem).

### DP15 — Quando uma peça é tirada do ar, a réplica das outras deve continuar?

- **Itens afetados:** OBS-CONSOLE-02
- **Opções:**
  - (A) Sim, registrando quantas ficaram fora.
  - (B) Não: como hoje, tudo para até a peça voltar.
- **Recomendação:** (A).
- **Etapas bloqueadas:** E014
- **Se não houver resposta:** manter (B) e avisar no console que tirar do ar para a réplica.

### DP16 — Quem são os responsáveis (titular e substituto) por editorial, coordenação comercial, publicação e revisão trimestral?

- **Itens afetados:** P-50, P-193, OBS-FLUXO-03, P-199, OBS-DECIS-01, P-30, P-40, P-60
- **Opções:**
  - (A) O dono como titular de todos os papéis neste primeiro ciclo, com um substituto.
  - (B) Nomear uma pessoa por papel agora.
- **Recomendação:** (A) até haver equipe. O repositório é público: registrar o papel e a data, sem nome de terceiros.
- **Etapas bloqueadas:** E069, E086, E151, E156, E174, E175 (outras 3 dependem delas)
- **Se não houver resposta:** as etapas de nomeação e aprovação (E151, E156, E174, E175) ficam bloqueadas.

### DP17 — Pesquisa com pessoas: quem participa e como acessam a prévia?

- **Itens afetados:** P-8, P-23, P-24, P-25, P-26, P-39, P-52, P-57, P-59, P-77, P-80, P-100, P-120, P-140, P-180, P-185, P-188, SF-26, SF-29, P-90
- **Opções:**
  - (A) Uma rodada única: 3 vendedores, 6 compradores (2 de diretoria, 2 de RH, 2 de marketing) e 3 pessoas que usam tecnologia assistiva, com o dono navegando junto na prévia protegida; leitura agregada do CRM só para ordenar ocasiões.
  - (B) Adiar a pesquisa: o site segue baseado em hipóteses; 2 requisitos de lançamento (pilotos) ficam bloqueados.
- **Recomendação:** (A), aproveitando o mesmo encontro para vários testes.
- **Etapas bloqueadas:** E044, E143–E149, E153, E157–E163, E183, E184 (outras 4 dependem delas)
- **Se não houver resposta:** agentes preparam só os roteiros (E143, E145, E158); as etapas de registro ficam bloqueadas.

### DP18 — Regras comerciais que o site deve aplicar: mínimos (pedido, múltiplo de caixa, gravação), técnicas por peça, embalagens e antecedência de data.

- **Itens afetados:** P-45, P-101, P-98, P-37, OBS-REV-01, P-27
- **Opções:**
  - (A) O comercial e a operação informam a tabela das 8 peças: uma tarde de trabalho; o site passa a validar e a informar.
  - (B) Manter só o mínimo cadastrado e "sob consulta" para o resto.
- **Recomendação:** (A) para mínimos e técnicas; antecedência: recusar só data passada e avisar prazo curto.
- **Etapas bloqueadas:** E150, E152, E164–E166
- **Se não houver resposta:** manter (B): E150, E152, E164 a E166 bloqueadas.

### DP19 — Reenvio de pedidos: quantas tentativas, quem opera a conciliação e onde se mede o prazo de atendimento?

- **Itens afetados:** P-139, APV1-16, OBS-SLA-01, P-138
- **Opções:**
  - (A) 8 tentativas com espera crescente; conciliação pela coordenação no console; qualificação com motivo no console até existir receptor; prazo medido no receptor.
  - (B) Sem reenvio automático: pedido que falhou depende de o cliente clicar de novo.
- **Recomendação:** (A).
- **Etapas bloqueadas:** E109–E111, E115, E116, E186 (outras 9 dependem delas)
- **Se não houver resposta:** preparar as migrations sem aplicar (E109, E115).
