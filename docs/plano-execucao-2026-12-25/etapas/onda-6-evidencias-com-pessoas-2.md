# Onda 6: Evidências com pessoas — E151 a E158

Objetivo: Pesquisa, direitos de imagem e aprovações que só pessoas podem dar ficam registradas. Leia antes as [regras globais](../PLANO_200_ETAPAS.md#4-regras-globais-de-execução); as decisões DPnn estão em [DECISOES_PENDENTES.md](../DECISOES_PENDENTES.md).

### E151 — Registrar as aprovações do escopo, do guia de marca e dos fluxos

- **Rastreio:** P-30, P-40, P-60
- **Onda / ordem:** onda 6 · depois de E065, E099 · paralelizável com E143, E149, E150
- **Objetivo de negócio:** as aprovações do dono ficam registradas com data, por papel.
- **Tipo:** coleta-evidência · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** DP16
- **Contexto mínimo:** P-30 (critério 30 do plano de 23/09): Registrar a aprovação de PO e comercial da lista de entrada e saída do MVP. P-40 (critério 40 do plano de 23/09): Fechar o guia de marca digital com exemplos aprovados por marca e comercial. P-60 (critério 60 do plano de 23/09): Documentar wireflows aprovados com entrada, saída, erro e responsável por transição.
- **Escopo — fazer:**
  1. (P-30) PR de documentação: criar docs/governance/approvals.json (lista de {id, etapa, papel, aprovadoEm, referencia}) com a entrada 'mvp-scope' apontando para DECISOES e pedir a revisão do dono na própria PR.
  2. (P-30) Coleta com o dono: aprovação (Approve) na PR; se pedir ajuste, editar DECISOES na mesma PR.
  3. (P-40) Coleta com o dono: aprovação registrada em docs/governance/approvals.json (id 'brand-guide').
  4. (P-60) Coleta com o dono: aprovação registrada em docs/governance/approvals.json (id 'wireflows').
- **Escopo — NÃO fazer:** Registrar papel e referência da aprovação; não publicar nome de terceiros.
- **Arquivos/objetos esperados:** `docs/governance/approvals.json` (novo).
- **Checklist de conclusão:**
  - [ ] `node -e "const a=require('./docs/governance/approvals.json');process.exit(a.some(x=>x.id==='mvp-scope'&&x.aprovadoEm)?0:1)"` → exit 0
  - [ ] `rg -c 'integração futura' docs/DESIGN_SYSTEM.md` → 0
  - [ ] `node -e "const a=require('./docs/governance/approvals.json');process.exit(a.some(x=>x.id==='brand-guide'&&x.aprovadoEm)?0:1)"` → exit 0
  - [ ] `rg -c '^\/ ' docs/WIREFLOWS.md` → 10 ou mais
  - [ ] Registro arquivado no caminho indicado, sem dado pessoal, e PR mergeada
  - [ ] Inventário atualizado: P-40, P-60, P-30 → resolvido (E151)
- **Evidência a anexar:** arquivo de registro sem dado pessoal e link da PR · **Rollback:** reverter a PR do registro · **Se travar:** regra 11.

### E152 — Opções reais de embalagem, com o que está e o que não está disponível

- **Rastreio:** P-37
- **Onda / ordem:** onda 6 · depois de E001 · paralelizável com E143, E153, E154
- **Objetivo de negócio:** o site só mostra embalagem que a Promo consegue fornecer.
- **Tipo:** coleta-evidência · **Risco:** R0 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** DP18
- **Contexto mínimo:** P-37 (critério 37 do plano de 23/09): Só há referência conceitual (caixa preta do hero). Falta docs/design/moodboard-embalagens.md com opções reais, fornecedor, disponibilidade e o que ainda não existe. Evidência: `docs/DESIGN_SYSTEM.md:54`.
- **Escopo — fazer:**
  1. Coleta com o dono: lista das embalagens disponíveis, fornecedor e mínimo de cada uma.
  2. PR de documentação: docs/design/moodboard-embalagens.md separando 'disponível' de 'ainda não disponível', sem imagem de terceiro sem licença.
- **Escopo — NÃO fazer:** Não preencher `packaging` das fichas a partir do moodboard (isso é P-95/P-107). Não usar imagem sem direito de uso.
- **Arquivos/objetos esperados:** `docs/design/moodboard-embalagens.md` (novo).
- **Checklist de conclusão:**
  - [ ] `rg -c 'disponível' docs/design/moodboard-embalagens.md` → 1 ou mais
  - [ ] Registro arquivado no caminho indicado, sem dado pessoal, e PR mergeada
  - [ ] Inventário atualizado: P-37 → resolvido (E152)
- **Evidência a anexar:** arquivo de registro sem dado pessoal e link da PR · **Rollback:** reverter a PR do registro · **Se travar:** regra 11.

### E153 — Teste da identidade visual com compradores

- **Rastreio:** P-39
- **Onda / ordem:** onda 6 · depois de E146 · paralelizável com E152, E154, E155
- **Objetivo de negócio:** a identidade é validada por compreensão e confiança, não por gosto.
- **Tipo:** coleta-evidência · **Risco:** R0 · **Esforço:** G · **Aprovação humana:** não
- **Decisão pendente:** DP17
- **Contexto mínimo:** P-39 (critério 39 do plano de 23/09): Existe uma única direção visual. Falta a segunda direção (mock estático) e docs/pesquisa/teste-identidade.md com o resultado por participante. Evidência: `docs/KPIS_FUNIL_E_HIPOTESES.md`.
- **Escopo — fazer:**
  1. Coleta com o dono: decidir se o teste entra na rodada de P-23.
  2. PR de documentação: docs/pesquisa/teste-identidade.md com protocolo (perguntas de compreensão e confiança, não 'gostou?') e a tabela de respostas.
- **Escopo — NÃO fazer:** Repositório público: não gravar nome, e-mail, telefone nem empresa de participante; usar códigos (C1, V1...), papel e segmento. Não inventar resultado de pesquisa nem marcar a etapa como done sem o arquivo de evidência.
- **Arquivos/objetos esperados:** `docs/pesquisa/teste-identidade.md` (novo).
- **Checklist de conclusão:**
  - [ ] `rg -c '^## Participante C[0-9]' docs/pesquisa/teste-identidade.md` → 5 ou mais
  - [ ] Registro arquivado no caminho indicado, sem dado pessoal, e PR mergeada
  - [ ] Inventário atualizado: P-39 → resolvido (E153)
- **Evidência a anexar:** arquivo de registro sem dado pessoal e link da PR · **Rollback:** reverter a PR do registro · **Se travar:** regra 11.

### E154 — Levantar e registrar os direitos de uso de cada imagem

- **Rastreio:** P-49, APV1-02
- **Onda / ordem:** onda 6 · depois de E001 · paralelizável com E152, E153, E156
- **Objetivo de negócio:** cada foto publicada passa a ter autorização documentada.
- **Tipo:** coleta-evidência · **Risco:** R0 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** DP12
- **Contexto mínimo:** P-49 (critério 49 do plano de 23/09): Obter e registrar direitos de publicação das fotos, marcas de terceiros e comprovações de sustentabilidade. APV1-02 (backlog de aproveitamento, 28/11): Elegibilidade editorial premium: peça só entra com aprovação e evidência por SKU.
- **Escopo — fazer:**
  1. (P-49) Só leitura: consultar nos portais de revenda dos três fornecedores citados no registro se há termo de uso de imagens para revendedores; salvar referência (endereço e data), sem copiar o texto.
  2. (P-49) Coleta com o dono: contrato, termo ou e-mail de autorização de cada fornecedor e o laudo/declaração de rPET do 93586.
  3. (P-49) PR de documentação: criar docs/editorial/media-rights.json com os 9 ativos de public/images (8 produtos + hero gerado) e guardar os documentos fora do repositório público, citando só a referência.
  4. (APV1-02) PR de documentação: preencher imageRightsEvidence de cada SKU em docs/editorial/product-review.json com a referência da licença e mudar o gate content-rights em docs/governance/release-governance.json para o estado comprovado.
- **Escopo — NÃO fazer:** Guardar contratos e e-mails fora do repositório público; no repositório só a referência.
- **Arquivos/objetos esperados:** `docs/editorial/product-review.json`, `docs/governance/release-governance.json`, `docs/editorial/media-rights.json` (novo).
- **Checklist de conclusão:**
  - [ ] `node -e "const m=require('./docs/editorial/media-rights.json');process.exit(m.length===9&&m.every(x=>x.sha256&&x.autorizacao)?0:1)"` → exit 0
  - [ ] `npm run check:governance` → OK
  - [ ] npm run check:editorial:ready → passa (0 pendentes)
  - [ ] rg -c 'licenca de terceiro nao documentada' docs/editorial/product-review.json → 0
  - [ ] Registro arquivado no caminho indicado, sem dado pessoal, e PR mergeada
  - [ ] Inventário: parte de P-49, APV1-02 anotada (E154)
- **Evidência a anexar:** arquivo de registro sem dado pessoal e link da PR · **Rollback:** reverter a PR do registro · **Se travar:** regra 11.

### E155 — Marcar como comprovado o requisito de direitos de conteúdo

- **Rastreio:** P-49, APV1-02
- **Onda / ordem:** onda 6 · depois de E077, E154 · paralelizável com E153, E156, E157
- **Objetivo de negócio:** um dos treze requisitos de lançamento sai de bloqueado com prova.
- **Tipo:** docs · **Risco:** R3 · **Esforço:** P · **Aprovação humana:** sim
- **Decisão pendente:** DP12
- **Contexto mínimo:** P-49 (critério 49 do plano de 23/09): Desde a PR #7 há procedência e sha256 de cada imagem no registro editorial, mas nenhuma licença: as 8 fotos são de fornecedores (três marcas citadas no registro) e a alegação rPET (…). Evidência: `docs/editorial/product-review.json`. Relacionados: APV1-02.
- **Escopo — fazer:**
  1. PR de governança (com aprovação do dono): passar o gate content-rights para proven com evidence = docs/editorial/media-rights.json.
- **Escopo — NÃO fazer:** Não anexar contrato nem e-mail com dado pessoal ao repositório público. Não marcar o gate como proven sem documento por ativo.
- **Arquivos/objetos esperados:** `docs/editorial/media-rights.json` (novo).
- **Checklist de conclusão:**
  - [ ] Aprovação humana registrada (quem e quando) antes de aplicar
  - [ ] `node -e "const g=require('./docs/governance/release-governance.json').requiredGates.find(x=>x.id==='content-rights');process.exit(g.state==='proven'&&g.evidence?0:1)"` → sai com 0
  - [ ] `npm run check:governance` → passa
  - [ ] `npm run check:editorial:ready` → passa
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário atualizado: APV1-02, P-49 → resolvido (E155)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E156 — Nomear o responsável editorial e ensaiar a retirada de uma peça

- **Rastreio:** P-50, OBS-FLUXO-03
- **Onda / ordem:** onda 6 · depois de E011 · paralelizável com E154, E155, E157
- **Objetivo de negócio:** há alguém responsável por tirar do ar um conteúdo errado.
- **Tipo:** coleta-evidência · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** DP16
- **Contexto mínimo:** P-50 (critério 50 do plano de 23/09): Nomear responsável e substituto pela manutenção editorial e ensaiar a retirada de um SKU. OBS-FLUXO-03 (FLUXO_PUBLICACAO_EDITORIAL.md): Nomear responsáveis, substitutos e prazo de resposta para a publicação editorial.
- **Escopo — fazer:**
  1. (P-50) Coleta com o dono: titular e substituto por papel (editorial, dados).
  2. (P-50) PR de documentação: registrar em docs/governance/approvals.json (id 'editorial-owner', papel, substituto) e atualizar docs/GOVERNANCA_EDITORIAL_E_CURADORIA.md:43.
  3. (P-50) Ensaio com a pessoa nomeada: tirar um SKU do ar e recolocar pelo console, registrando data, SKU e tempo em docs/audit (sem token nem dado pessoal).
  4. (OBS-FLUXO-03) Dono informa os nomes e o prazo de resposta; PR só de docs registra em docs/FLUXO_PUBLICACAO_EDITORIAL.md e docs/GOVERNANCA_EDITORIAL_E_CURADORIA.md.
- **Escopo — NÃO fazer:** Registrar papel, não nome de terceiros; recolocar a peça no ar ao fim do ensaio.
- **Arquivos/objetos esperados:** `docs/GOVERNANCA_EDITORIAL_E_CURADORIA.md`, `docs/FLUXO_PUBLICACAO_EDITORIAL.md`, `docs/governance/approvals.json` (novo).
- **Checklist de conclusão:**
  - [ ] `node -e "const a=require('./docs/governance/approvals.json');process.exit(a.some(x=>x.id==='editorial-owner'&&x.substituto)?0:1)"` → exit 0
  - [ ] `rg -c 'ensaio de retirada' docs/audit` → 1 ou mais arquivos
  - [ ] docs/FLUXO_PUBLICACAO_EDITORIAL.md lista titular e substituto por papel, com data
  - [ ] Registro arquivado no caminho indicado, sem dado pessoal, e PR mergeada
  - [ ] Inventário atualizado: P-50, OBS-FLUXO-03 → resolvido (E156)
- **Evidência a anexar:** arquivo de registro sem dado pessoal e link da PR · **Rollback:** reverter a PR do registro · **Se travar:** regra 11.

### E157 — Teste de árvore: compradores acham categoria e pedido de orçamento

- **Rastreio:** P-59, P-52
- **Onda / ordem:** onda 6 · depois de E146 · paralelizável com E155, E156, E158
- **Objetivo de negócio:** os nomes do menu são os que o comprador entende.
- **Tipo:** coleta-evidência · **Risco:** R0 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** DP17
- **Contexto mínimo:** P-59 (critério 59 do plano de 23/09): Validar a arquitetura de informação com compradores (teste de árvore ou tarefas de localização). P-52 (critério 52 do plano de 23/09): Confirmar por tree test que compradores acham categoria e pedido de orçamento com os rótulos atuais.
- **Escopo — fazer:**
  1. (P-59) PR de documentação: docs/pesquisa/teste-arvore.md com a árvore atual (rotas de docs/ARQUITETURA_INFORMACAO_E_FLUXOS.md e as 6 coleções de src/lib/catalog-library.ts) e 5 tarefas.
  2. (P-59) Coleta com o dono: aplicar com 5 compradores e devolver sucesso/falha por tarefa.
  3. (P-59) PR de documentação: preencher resultados e a lista de mudanças.
  4. (P-52) Executar P-59 (mesmo teste) incluindo duas tarefas: achar uma categoria e pedir orçamento.
- **Escopo — NÃO fazer:** Repositório público: não gravar nome, e-mail, telefone nem empresa de participante; usar códigos (C1, V1...), papel e segmento. Não inventar resultado de pesquisa nem marcar a etapa como done sem o arquivo de evidência.
- **Arquivos/objetos esperados:** `docs/ARQUITETURA_INFORMACAO_E_FLUXOS.md`, `src/lib/catalog-library.ts`, `docs/pesquisa/teste-arvore.md` (novo).
- **Checklist de conclusão:**
  - [ ] `rg -c '^\/ T[0-9]' docs/pesquisa/teste-arvore.md` → 5 ou mais
  - [ ] `rg -c 'pedir orçamento' docs/pesquisa/teste-arvore.md` → 1 ou mais
  - [ ] Registro arquivado no caminho indicado, sem dado pessoal, e PR mergeada
  - [ ] Inventário atualizado: P-59, P-52 → resolvido (E157)
- **Evidência a anexar:** arquivo de registro sem dado pessoal e link da PR · **Rollback:** reverter a PR do registro · **Se travar:** regra 11.

### E158 — Roteiros do teste da home e da decisão de produto

- **Rastreio:** P-80, P-77, P-100
- **Onda / ordem:** onda 6 · depois de E143 · paralelizável com E157, E160, E161
- **Objetivo de negócio:** os testes com compradores medem compreensão sem ajuda do moderador.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** DP17
- **Contexto mínimo:** P-80 (critério 80 do plano de 23/09): Validar a home com cinco compradores sem explicação do moderador. P-100 (critério 100 do plano de 23/09): Validar com compradores a decisão de produto (inclusões, mínimo, próxima ação). Relacionados: P-77.
- **Escopo — fazer:**
  1. (P-80) PR de documentação: docs/pesquisa/teste-home.md com protocolo (tarefa única, sem ajuda) e tabela de 5 participantes.
  2. (P-100) PR de documentação: docs/pesquisa/teste-decisao-produto.md com 3 perguntas por ficha (inclusões, mínimo, próximo passo) aplicadas a 2 fichas, uma delas kit.
- **Escopo — NÃO fazer:** Repositório público: não gravar nome, e-mail, telefone nem empresa de participante; usar códigos (C1, V1...), papel e segmento. Não inventar resultado de pesquisa nem marcar a etapa como done sem o arquivo de evidência.
- **Arquivos/objetos esperados:** `docs/pesquisa/teste-home.md` (novo), `docs/pesquisa/teste-decisao-produto.md` (novo).
- **Checklist de conclusão:**
  - [ ] `rg -c '^## Participante C[0-9]' docs/pesquisa/teste-home.md` → 5 ou mais
  - [ ] `rg -c '^## Participante C[0-9]' docs/pesquisa/teste-decisao-produto.md` → 5 ou mais
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário: parte de P-80, P-77, P-100 anotada (E158)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.
