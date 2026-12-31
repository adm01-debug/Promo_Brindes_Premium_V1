# Matriz de rastreabilidade, parte 2 — APV1-18 a OBS-VALID-01

Parte de [MATRIZ_RASTREABILIDADE.md](../MATRIZ_RASTREABILIDADE.md). "—" em Etapas quer dizer que o item só anda com a decisão indicada.

| ID | Item | Fonte | Classe / situação em 31/12 | Risco | Etapas | Decisão |
| --- | --- | --- | --- | --- | --- | --- |
| APV1-18 | Portal opcional e histórico do cliente (consulta após e-mail confirmado) | backlog de aproveitamento, 28/11 | não iniciado / pede decisão | R3 | — | DP28 |
| APV1-19 | Propostas privadas e versões (documento com autorização atual e URL curta) | backlog de aproveitamento, 28/11 | não iniciado / pede decisão | R3 | — | DP28 |
| APV1-20 | Ajustes e recompra a partir do histórico, com revalidação | backlog de aproveitamento, 28/11 | não iniciado / pede decisão | R3 | — | DP28 |
| APV1-21 | Retenção e pedido de exclusão de dados de contato, rastreável e com nova tentativa | backlog de aproveitamento, 28/11 | não iniciado / aberto | R3 | E105, E118–E120, E135, E142 | DP02 |
| APV1-23 | Testes SQL e conferência de drift no CI (reconstrução, pgTAP, concorrência, tipos e schema (…) | backlog de aproveitamento, 28/11 | parcial | R3 | E041, E093, E094 | — |
| APV1-24 | Métricas de funil sem dados pessoais (eventos mínimos, URL redigida em todos os SDKs) | backlog de aproveitamento, 28/11 | não iniciado / pede decisão | R3 | E028 | DP31 |
| APV1-25 | Saúde e alertas operacionais (fila, idade da pendência, falhas por estágio, responsável) | backlog de aproveitamento, 28/11 | parcial | R3 | E009, E012, E013, E126 | DP05 |
| APV1-26 | SSR preservado e orçamento por rota, sem SDK de autenticação na vitrine | backlog de aproveitamento, 28/11 | parcial | R1 | E026 | — |
| APV1-27 | Primeiro resultado no mobile: topo compacto, filtros em painel, contagem junto dos produtos | backlog de aproveitamento, 28/11 | pronto fora da main / aberto | R1 | E039, E184 | DP10 |
| APV1-28 | Conteúdo por intenção e ocasiões (páginas úteis com conteúdo próprio, canonical, SSR e sitemap) | backlog de aproveitamento, 28/11 | parcial | R1 | E027, E041 | — |
| APV1-29 | Governança de documentação: requisito ligado a código, teste, status e dono. | backlog de aproveitamento, 28/11 | parcial | R3 | E040, E041, E046, E195 | — |
| APV1-30 | Arquivo de marca e prova final (upload privado, validação, prova versionada) | backlog de aproveitamento, 28/11 | não iniciado / pede decisão | R3 | — | DP30 |
| APV1-31 | Staging e piloto comercial (selecionar, enviar, receber, atribuir, responder e reconciliar) | backlog de aproveitamento, 28/11 | não iniciado / pede pessoa ou outro sistema | R3 | E178, E183 | DP03 |
| SF-03 | Ocasiões das coleções integradas à busca; coleção inválida não abre o catálogo inteiro | backlog do Super Filtro | parcial | R1 | E071, E104, E194 | — |
| SF-08 | Limpar por opção, por dimensão e todos, com ordenação preservada e uma confirmação discreta | backlog do Super Filtro | parcial | R1 | E072, E194 | — |
| SF-15 | Busca normalizada e aliases controlados (SKU exato, acentos, múltiplas palavras, aliases) | backlog do Super Filtro | parcial | R1 | E045, E194 | — |
| SF-18 | Preferências salvas do comprador (no banco premium, sem copiar saved_filters do V4) | backlog do Super Filtro | não iniciado / pede decisão | R3 | — | DP28 |
| SF-20 | Filtro de cores com dados verificáveis (ID, rótulo, variante, foto correspondente) | backlog do Super Filtro | não iniciado / pede decisão | R3 | — | DP28 |
| SF-21 | Filtro de materiais com uma fonte de estado (grupo/tipo controlados) | backlog do Super Filtro | parcial / pede decisão | R1 | — | DP33 |
| SF-22 | Técnicas de personalização verificadas por produto e área | backlog do Super Filtro | não iniciado / pede decisão | R3 | — | DP28 |
| SF-23 | Preço comercial público por quantidade/configuração | backlog do Super Filtro | adiado na fonte / pede decisão | R3 | — | DP29 |
| SF-24 | Disponibilidade na mesma variante (cor + tamanho + quantidade + data da leitura) | backlog do Super Filtro | adiado na fonte / pede decisão | R3 | — | DP28 |
| SF-25 | Prazo solicitado como requisito do briefing; filtro de entrega só com regra verificável | backlog do Super Filtro | parcial / pede decisão | R3 | — | DP28 |
| SF-26 | Acessibilidade e regressão da jornada dos filtros, com homologação manual | backlog do Super Filtro | parcial / pede pessoa ou outro sistema | R0 | E162, E194 | DP17 |
| SF-27 | Desempenho dos filtros medido com volume representativo e cache frio | backlog do Super Filtro | parcial | R1 | E089, E194 | — |
| SF-28 | Métricas de uso dos filtros com minimização (evento local pronto. | backlog do Super Filtro | parcial | R1 | E028, E194 | — |
| SF-29 | Homologar o deploy autenticado do Super Filtro V4 e tarefas reais com vendedores e compradores | backlog do Super Filtro | não iniciado / pede pessoa ou outro sistema | R0 | E163, E194 | DP17 |
| SF-30 | SEO de facetas e coleções (coleção editorial indexável, URL combinatória não) | backlog do Super Filtro | parcial / pede decisão | R3 | — | DP32 |
| OBS-A11Y-01 | Corrigir a regra de texto alternativo descrita na auditoria de acessibilidade | AUDITORIA_ACESSIBILIDADE_CONTEUDO.md | documento não confere / aberto | R0 | E062 | — |
| OBS-A11Y-02 | Incluir o console /operacoes na matriz de acessibilidade (landmarks, reflow, axe) | AUDITORIA_ACESSIBILIDADE_CONTEUDO.md | parcial / aberto | R1 | E076 | — |
| OBS-AI-01 | Atualizar o mapa de rotas e os estados de recuperação da arquitetura de informação | ARQUITETURA_INFORMACAO_E_FLUXOS.md | documento não confere / aberto | R0 | E064 | — |
| OBS-AMEACAS-01 | Atualizar o modelo de ameaças para o que entrou em novembro e aprovar os riscos residuais | MODELO_DE_AMEACAS_PREVIA.md | parcial / aberto | R0 | E058, E133 | DP37 |
| OBS-ARQ-01 | Dividir a tela principal em ilhas (busca, seleção, personalização) medindo o bundle | ARQUITETURA_E_INTEGRACAO.md | não iniciado / aberto | R1 | E095–E097 | — |
| OBS-ARQ-03 | Registrar no pedido a versão do aviso de privacidade aceito e alinhar o contrato de referência (…) | ARQUITETURA_E_INTEGRACAO.md | não iniciado / aberto | R3 | E059, E121–E123 | DP02 |
| OBS-AUDINT-02 | Investigar o 403 das imagens primárias do cadastro e comprovar que as fotos publicadas são as (…) | AUDITORIA_PROJETO_INTERNO.md | não iniciado / não verificado em 31/12 | R0 | E171 | DP12 |
| OBS-BRIEF-01 | Contrato de briefing completo: respostas que a rota devolve e o documento não lista | CONTRATO_BRIEFING_V1.md | documento não confere / aberto | R0 | E055 | — |
| OBS-CATALOGO-01 | Mover busca, facetas e leitura paginada do catálogo para função ou view no banco | CONTRATO_CATALOGO_PUBLICO_V1.md | adiado na fonte / pede decisão | R3 | — | DP33 |
| OBS-CATALOGOS-01 | Paginar o carregador das coleções para passar de 24 peças por leitura | CATALOGOS.md | não iniciado / pede decisão | R1 | — | DP33 |
| OBS-CATALOGOS-02 | Versão para baixar ou imprimir das coleções (PDF ou página imprimível) | CATALOGOS.md | não iniciado / pede decisão | R1 | — | DP35 |
| OBS-CATALOGOS-03 | Guias completos de técnica e planejamento nas coleções, com participação do comercial | CATALOGOS.md | parcial / pede pessoa ou outro sistema | R1 | E169 | DP36 |
| OBS-CATALOGOS-04 | Corrigir contagens e estado vencidos em CATALOGOS.md | CATALOGOS.md | documento não confere / aberto | R0 | E049 | — |
| OBS-CI-01 | Destravar a CI: teste do briefing estruturado usa data fixa que já passou | conferência de 31/12 | regressão / aberto | R3 | E006, E007 | — |
| OBS-CONSOLE-01 | Ficha técnica editada no console é desfeita pela réplica diária | CONSOLE_DE_OPERACAO.md | parcial / aberto | R2 | E016, E017 | DP14 |
| OBS-CONSOLE-02 | Tirar uma peça do ar pelo console para a réplica das outras sete | CATALOGO_ORIGEM_SOMENTE_LEITURA.md | parcial / aberto | R2 | E014 | DP15 |
| OBS-CONSOLE-03 | Reordenar as peças da vitrine pelo console | CONSOLE_DE_OPERACAO.md | não iniciado / pede decisão | R3 | — | DP35 |
| OBS-CONSOLE-04 | Botão 'replicar agora' dentro do console | CONSOLE_DE_OPERACAO.md | adiado na fonte / pede decisão | R3 | — | DP35 |
| OBS-CONSOLE-05 | Console mostra só os 200 leads e 200 limites mais recentes, sem busca nem paginação | CONSOLE_DE_OPERACAO.md | não iniciado / aberto | R1 | E090 | — |
| OBS-CONSOLE-06 | Envio e reenvio de lead ao comercial dependem do receptor homologado | CONSOLE_DE_OPERACAO.md | não iniciado / pede pessoa ou outro sistema | R2 | E140 | DP01 |
| OBS-CONSOLE-07 | Ações do console não têm teste automático contra banco real; a prova é manual, de 26/11 | CONSOLE_DE_OPERACAO.md | parcial / aberto | R3 | E091, E092 | — |
| OBS-CONSOLE-08 | Revalidar no banco premium o inventário, as permissões e o registro de migrations descritos no (…) | CONSOLE_DE_OPERACAO.md | não verificável | R0 | E002, E052 | — |
| OBS-CONSOLE-09 | Aviso de réplica atrasada fala em 'preço antigo', mas a vitrine não mostra preço | CONSOLE_DE_OPERACAO.md | documento não confere / aberto | R1 | E023 | — |
| OBS-DB-01 | Documento do banco da vitrine corrigido para o estado de hoje (16 migrations, 5 tabelas (…) | SUPABASE_SITE_DATABASE.md | documento não confere / aberto | R0 | E052, E196 | — |
| OBS-DB-02 | Vincular a CLI do Supabase ao projeto da vitrine e parar de aplicar migration à mão | SUPABASE_SITE_DATABASE.md | parcial / pede pessoa ou outro sistema | R3 | E002, E127 | DP23 |
| OBS-DBHARD-01 | Provar backup e restauração do banco da vitrine antes de coletar contatos | 2026-09-22-database-hardening.md | não verificável | R3 | E128, E129 | DP22 |
| OBS-DECIS-01 | Executar e registrar a revisão trimestral (primeira semana útil de janeiro, abril, julho e (…) | DECISOES_PRODUTO_OPERACAO_2026-09-23.md | não iniciado / aberto | R0 | E069, E174, E200 | DP16 |
| OBS-DEPLOY-01 | Descobrir por que a Vercel não registra deployment desde 04/12 e garantir que o próximo merge (…) | conferência de 31/12 | regressão / não verificado em 31/12 | R3 | E002, E005, E007, E008, E024 | DP23 |
| OBS-DOC-01 | Auditoria comparativa cita contagem antiga do plano (84/68/48) | AUDITORIA_COMPARATIVA_PROMO_BRINDES_V1.md | documento não confere / aberto | R0 | E060 | — |
| OBS-DOC-02 | README das evidências diz que backlog.json é a fonte do CSV e que só 3 itens mudaram | README.md | documento não confere / aberto | R0 | E043 | — |
| OBS-DOC-03 | CSV diz que as 8 fichas aguardam aprovação editorial, mas estão aprovadas desde 25/11 | backlog de aproveitamento, 28/11 | documento não confere / aberto | R0 | E041, E195 | — |
| OBS-DS-01 | Preservar no repositório as licenças das fontes servidas pelo site | DESIGN_SYSTEM.md | não iniciado / aberto | R0 | E066 | — |
| OBS-EDIT-01 | Corrigir a contradição sobre a aprovação das 8 fichas (aprovadas no registro, bloqueadas nos (…) | product-review.json | documento não confere / aberto | R0 | E061, E068 | DP11 |
| OBS-EDIT-02 | Fazer o gate editorial de lançamento exigir direitos e aprovação comercial, como os documentos (…) | README.md | parcial / aberto | R1 | E077 | DP11 |
| OBS-EDIT-03 | Corrigir na gestão as descrições curtas truncadas dos SKUs 08255 e MA-02801 | README.md | não iniciado / pede pessoa ou outro sistema | R0 | E170 | — |
| OBS-ENV-01 | Alinhar .env.example e README às variáveis que o código realmente lê | README.md | documento não confere / aberto | R0 | E018 | — |
| OBS-ESTR-01 | Estimar o custo do projeto (fotografia, integrações, operação) depois de validar o escopo | ESTRATEGIA_E_PESQUISA.md | não iniciado / pede decisão | R0 | — | DP27 |
| OBS-FLUXO-01 | Guia de publicação ignora o console /operacoes, que também publica e retira peças | FLUXO_PUBLICACAO_EDITORIAL.md | documento não confere / aberto | R0 | E051 | — |
| OBS-FLUXO-02 | Registro de cada mudança de publicação não tem lugar definido nem é gravado pelo console | FLUXO_PUBLICACAO_EDITORIAL.md | não iniciado / aberto | R3 | E100 | DP24 |
| OBS-FLUXO-03 | Nomear responsáveis, substitutos e prazo de resposta para a publicação editorial | FLUXO_PUBLICACAO_EDITORIAL.md | não iniciado / pede pessoa ou outro sistema | R0 | E156 | DP16 |
| OBS-FLUXO-04 | Curadoria presa em exatamente 8 peças: não dá para só retirar uma do snapshot | FLUXO_PUBLICACAO_EDITORIAL.md | não iniciado / pede decisão | R1 | E015 | DP04 |
| OBS-INV-01 | Atualizar o inventário de componentes (console de operação ausente e regra do /planejamento (…) | INVENTARIO_DE_COMPONENTES.md | documento não confere / aberto | R0 | E063 | — |
| OBS-KPI-01 | Atualizar o baseline do KPI 'Saúde do catálogo' para o estado real | KPIS_FUNIL_E_HIPOTESES.md | documento não confere / aberto | R0 | E061 | DP11 |
| OBS-OBSERV-01 | Ligar os alertas definidos a um provedor e a um canal de plantão | OBSERVABILIDADE_E_ALERTAS.md | não iniciado / aberto | R3 | E012, E067, E124–E126 | DP05 |
| OBS-OBSERV-02 | Réplica diária do catálogo (gestão → vitrine) volta a rodar e passa a dizer o que falhou | OBSERVABILIDADE_E_ALERTAS.md | regressão / aberto | R2 | E004, E009–E011 | DP04 |
| OBS-OBSERV-03 | Evento de descoberta do navegador ligado a algum coletor (ou declarado só local) | OBSERVABILIDADE_E_ALERTAS.md | pronto fora da main / pede decisão | R1 | E028, E067 | DP31 |
| OBS-ORIGEM-01 | Corrigir a lista de campos conferidos e datar as contagens em (…) | CATALOGO_ORIGEM_SOMENTE_LEITURA.md | documento não confere / aberto | R0 | E048 | — |
| OBS-ORIGEM-02 | Certificar, no sistema de origem, que a chave publishable só consegue ler a view pública | CATALOGO_ORIGEM_SOMENTE_LEITURA.md | não verificável / pede pessoa ou outro sistema | R3 | E172 | — |
| OBS-ORIGEM-03 | Data mostrada ao público ('Dados editoriais confirmados em 20.09.2026') não acompanha as (…) | CATALOGO_ORIGEM_SOMENTE_LEITURA.md | parcial / aberto | R1 | E075 | DP26 |
| OBS-PERF-01 | Cumprir de forma estável a meta de LCP de laboratório (2,5 s) no celular | ORCAMENTO_DESEMPENHO.md | parcial / aberto | R1 | E087, E088 | — |
| OBS-PRIV-01 | Inventário de privacidade do runtime corrigido: cookie de sessão do console | INVENTARIO_PRIVACIDADE_RUNTIME.md | documento não confere / aberto | R0 | E036, E057 | DP09 |
| OBS-PRS-01 | Ordem de aterrissagem das 16 PRs de implementação e fechamento das 3 de resgate | conferência de 31/12 | pronto fora da main / aberto | R3 | E001, E025, E042, E046 | DP06 |
| OBS-PRS-30 | Reexecução automática dos testes de navegador na CI | conferência de 31/12 | pronto fora da main / aberto | R3 | E019 | DP07 |
| OBS-PUBWIN-01 | Corrigir a contagem de contratos de banco citada como evidência reproduzível | 2026-09-22-catalog-publication-window.md | documento não confere / aberto | R0 | E056 | — |
| OBS-README-01 | README diz que não há atualização automática do catálogo; existe réplica diária | README.md | documento não confere / aberto | R0 | E047 | — |
| OBS-README-02 | README parado em 23/09: não cita console, ficha técnica nem réplica. | README.md | documento não confere / aberto | R0 | E047, E070, E196 | — |
| OBS-README-03 | Lista de comandos do README não bate com o que o CI roda | README.md | documento não confere / aberto | R0 | E047 | — |
| OBS-RELEASE-01 | Corrigir a auditoria de release que ainda diz que a main não tem proteção | 2026-09-22-release-operations.md | documento não confere / aberto | R0 | E003, E054 | — |
| OBS-RELEASE-02 | Inventariar e remover as variáveis legadas de produção na Vercel | 2026-09-22-release-operations.md | não verificável | R3 | E130, E131 | DP23 |
| OBS-RELEASE-03 | Roteiros de publicação e de volta com responsável, alvos atuais e conferência automática após (…) | 2026-09-22-release-operations.md | parcial / aberto | R3 | E101, E102 | — |
| OBS-REPLICA-01 | Restabelecer a réplica diária gestão→premium, parada desde 12/12 por violação do contrato de (…) | conferência de 31/12 | regressão / aberto | R2 | E004, E009–E011, E024 | DP04 |
| OBS-REPLICA-02 | Avisar alguém quando a réplica diária falhar ou ficar parada | OBSERVABILIDADE_E_ALERTAS.md | não iniciado / aberto | R3 | E012, E013, E024 | DP05 |
| OBS-REV-01 | Definir e aplicar as regras comerciais de data do briefing (antecedência, data passada) | REVISAO_EXAUSTIVA_PLANO.md | não iniciado / pede pessoa ou outro sistema | R1 | E081, E166 | DP18 |
| OBS-REV-02 | Revisar o plano de 200 etapas contra a main atual (última revisão em 23/09, antes das PRs #3 a (…) | REVISAO_EXAUSTIVA_PLANO.md | documento não confere / aberto | R0 | E068, E070, E191–E193, E197, E199 | — |
| OBS-SFAUD-01 | Estado vazio orientado: sugerir retirar uma preferência e oferecer um caminho para o comercial | AUDITORIA_SUPER_FILTRO.md | parcial | R1 | E073 | — |
| OBS-SFAUD-02 | Anunciar o total de resultados em região de status depois de cada atualização do filtro | AUDITORIA_SUPER_FILTRO.md | parcial | R1 | E074, E104 | — |
| OBS-SFAUD-03 | Corrigir afirmações vencidas da auditoria do Super Filtro | AUDITORIA_SUPER_FILTRO.md | documento não confere / aberto | R0 | E050 | — |
| OBS-SFIMPL-01 | Atualizar a versão do contrato e datar as contagens no registro de implementação da descoberta | 2026-09-22-super-filter-implementation.md | documento não confere / aberto | R0 | E050 | — |
| OBS-SLA-01 | Qualificação do pedido com motivo e autor, como exige o contrato operacional | OPERACAO_COMERCIAL_E_SLA.md | parcial / aberto | R3 | E105, E115–E117, E142 | DP19 |
| OBS-VALID-01 | Documento de validação corrigido para o estado de hoje | VALIDACAO.md | documento não confere / aberto | R0 | E053, E196 | — |
