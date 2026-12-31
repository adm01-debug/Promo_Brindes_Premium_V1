# Onda 6: Evidências com pessoas — E143 a E150

Objetivo: Pesquisa, direitos de imagem e aprovações que só pessoas podem dar ficam registradas. Leia antes as [regras globais](../PLANO_200_ETAPAS.md#4-regras-globais-de-execução); as decisões DPnn estão em [DECISOES_PENDENTES.md](../DECISOES_PENDENTES.md).

Dependências (a seta aponta para a etapa que espera):

```mermaid
graph LR
  E001 --> E143 & E152 & E154
  E143 --> E144 & E145 & E147 & E158
  E145 --> E146
  E144 --> E148
  E147 --> E148 & E166 & E169
  E146 --> E149 & E153 & E157 & E176
  E011 --> E150 & E156
  E065 --> E151
  E099 --> E151
  E154 --> E155 & E167 & E176
  E077 --> E155
  E158 --> E159
  E098 --> E160
  E019 --> E161
  E074 --> E162 & E163
  E150 --> E164 & E165
  E081 --> E166
  E167 --> E168
  E004 --> E170 & E171 & E172
  E061 --> E173
  E069 --> E174
  E117 --> E175
  E156 --> E176
```

### E143 — Regras de anonimização e roteiro de observação do comercial

- **Rastreio:** P-8
- **Onda / ordem:** onda 6 · depois de E001 · paralelizável com E150–E152
- **Objetivo de negócio:** a pesquisa com a equipe pode ser registrada em repositório público sem expor ninguém.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** DP17
- **Contexto mínimo:** P-8 (critério 8 do plano de 23/09): Nenhuma sessão registrada. Falta o arquivo docs/pesquisa/observacao-comercial.md com 3 sessões (data, papel do participante, tarefa, tempo por tarefa, erros, necessidades).
- **Escopo — fazer:**
  1. PR de documentação: criar docs/pesquisa/README.md (regras de anonimização para repositório público) e docs/pesquisa/observacao-comercial.md com roteiro e tabela vazia (sessão, data, papel, tarefa, tempo, erros, necessidades).
- **Escopo — NÃO fazer:** Repositório público: não gravar nome, e-mail, telefone nem empresa de participante; usar códigos (C1, V1...), papel e segmento. Não inventar resultado de pesquisa nem marcar a etapa como done sem o arquivo de evidência.
- **Arquivos/objetos esperados:** `docs/pesquisa/README.md` (novo), `docs/pesquisa/observacao-comercial.md` (novo).
- **Checklist de conclusão:**
  - [ ] `test -f docs/pesquisa/observacao-comercial.md && rg -c '^## Sessão' docs/pesquisa/observacao-comercial.md` → 3 ou mais
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário: parte de P-8 anotada (E143)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E144 — Registrar três sessões de observação do comercial

- **Rastreio:** P-8
- **Onda / ordem:** onda 6 · depois de E143 · paralelizável com E145–E147
- **Objetivo de negócio:** o site passa a se apoiar em como o vendedor trabalha de fato.
- **Tipo:** coleta-evidência · **Risco:** R0 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** DP17
- **Contexto mínimo:** P-8 (critério 8 do plano de 23/09): Nenhuma sessão registrada. Falta o arquivo docs/pesquisa/observacao-comercial.md com 3 sessões (data, papel do participante, tarefa, tempo por tarefa, erros, necessidades).
- **Escopo — fazer:**
  1. Coleta com o dono: pedir 3 representantes e datas; o dono (ou quem ele indicar) acompanha as sessões e devolve as anotações.
  2. PR de documentação: preencher as 3 sessões e uma síntese de necessidades ligadas aos campos do briefing (src/lib/briefing.ts).
- **Escopo — NÃO fazer:** Repositório público: não gravar nome, e-mail, telefone nem empresa de participante; usar códigos (C1, V1...), papel e segmento. Não inventar resultado de pesquisa nem marcar a etapa como done sem o arquivo de evidência.
- **Arquivos/objetos esperados:** `src/lib/briefing.ts`.
- **Checklist de conclusão:**
  - [ ] `test -f docs/pesquisa/observacao-comercial.md && rg -c '^## Sessão' docs/pesquisa/observacao-comercial.md` → 3 ou mais
  - [ ] Registro arquivado no caminho indicado, sem dado pessoal, e PR mergeada
  - [ ] Inventário atualizado: P-8 → resolvido (E144)
- **Evidência a anexar:** arquivo de registro sem dado pessoal e link da PR · **Rollback:** reverter a PR do registro · **Se travar:** regra 11.

### E145 — Roteiro de entrevista com compradores

- **Rastreio:** P-23
- **Onda / ordem:** onda 6 · depois de E143 · paralelizável com E144, E147, E148
- **Objetivo de negócio:** as entrevistas perguntam sobre compras reais, não sobre gosto.
- **Tipo:** docs · **Risco:** R0 · **Esforço:** P · **Aprovação humana:** não
- **Decisão pendente:** DP17
- **Contexto mínimo:** P-23 (critério 23 do plano de 23/09): Zero entrevistas. Falta docs/pesquisa/entrevistas-compradores.md com 6 registros (segmento, ocasião, verba investigada nas 3 faixas de DECISOES, dificuldades, critério de (…).
- **Escopo — fazer:**
  1. PR de documentação: criar docs/pesquisa/roteiro-compradores.md (perguntas sobre última compra, verba nas faixas até R$ 100, R$ 101–250, acima de R$ 250, critérios de aprovação) com seções reutilizadas por P-39, P-77, P-80 e P-100.
- **Escopo — NÃO fazer:** Repositório público: não gravar nome, e-mail, telefone nem empresa de participante; usar códigos (C1, V1...), papel e segmento. Não inventar resultado de pesquisa nem marcar a etapa como done sem o arquivo de evidência.
- **Arquivos/objetos esperados:** `docs/pesquisa/roteiro-compradores.md` (novo).
- **Checklist de conclusão:**
  - [ ] `git diff --stat` da PR mostra só os arquivos desta etapa
  - [ ] CI verde (verificação automática e contratos de banco) e PR mergeada na `main`
  - [ ] Inventário: parte de P-23 anotada (E145)
- **Evidência a anexar:** link da PR e saída dos comandos do checklist · **Rollback:** reverter a PR · **Se travar:** regra 11.

### E146 — Registrar seis entrevistas com compradores

- **Rastreio:** P-23
- **Onda / ordem:** onda 6 · depois de E145 · paralelizável com E144, E147, E148
- **Objetivo de negócio:** as personas deixam de ser hipótese.
- **Tipo:** coleta-evidência · **Risco:** R0 · **Esforço:** G · **Aprovação humana:** não
- **Decisão pendente:** DP17
- **Contexto mínimo:** P-23 (critério 23 do plano de 23/09): Zero entrevistas. Falta docs/pesquisa/entrevistas-compradores.md com 6 registros (segmento, ocasião, verba investigada nas 3 faixas de DECISOES, dificuldades, critério de (…).
- **Escopo — fazer:**
  1. Coleta com o dono: lista de 6 compradores e autorização; entrevistas feitas pelo comercial ou pelo dono.
  2. PR de documentação: docs/pesquisa/entrevistas-compradores.md com 6 registros anonimizados e síntese (o que confirma ou derruba cada persona de ESTRATEGIA §5).
- **Escopo — NÃO fazer:** Repositório público: não gravar nome, e-mail, telefone nem empresa de participante; usar códigos (C1, V1...), papel e segmento. Não inventar resultado de pesquisa nem marcar a etapa como done sem o arquivo de evidência.
- **Arquivos/objetos esperados:** `docs/pesquisa/entrevistas-compradores.md` (novo).
- **Checklist de conclusão:**
  - [ ] `rg -c '^## Entrevista C[0-9]' docs/pesquisa/entrevistas-compradores.md` → 6 ou mais
  - [ ] Registro arquivado no caminho indicado, sem dado pessoal, e PR mergeada
  - [ ] Inventário atualizado: P-23 → resolvido (E146)
- **Evidência a anexar:** arquivo de registro sem dado pessoal e link da PR · **Rollback:** reverter a PR do registro · **Se travar:** regra 11.

### E147 — Vendedores validam os campos do briefing

- **Rastreio:** P-24
- **Onda / ordem:** onda 6 · depois de E143 · paralelizável com E144–E146
- **Objetivo de negócio:** o formulário pede o que o vendedor precisa para montar a proposta.
- **Tipo:** coleta-evidência · **Risco:** R0 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** DP17
- **Contexto mínimo:** P-24 (critério 24 do plano de 23/09): Campos do briefing (src/lib/briefing.ts) nunca foram validados por vendedor. Falta docs/pesquisa/entrevistas-vendedores.md com 3 registros e a tabela campo → (…). Evidência: `docs/audit/2026-09-22-briefing-structured.md`.
- **Escopo — fazer:**
  1. PR de documentação: docs/pesquisa/roteiro-vendedores.md listando os campos atuais do contrato (docs/CONTRATO_BRIEFING_V1.md) para o vendedor classificar.
  2. Coleta com o dono: 3 vendedores respondem o roteiro (pode ser na mesma sessão de P-8).
  3. PR de documentação: docs/pesquisa/entrevistas-vendedores.md com a tabela de campos e objeções; marcar as caixas 1 e 4 de docs/audit/2026-09-22-briefing-structured.md.
- **Escopo — NÃO fazer:** Repositório público: não gravar nome, e-mail, telefone nem empresa de participante; usar códigos (C1, V1...), papel e segmento. Não inventar resultado de pesquisa nem marcar a etapa como done sem o arquivo de evidência.
- **Arquivos/objetos esperados:** `docs/CONTRATO_BRIEFING_V1.md`, `docs/audit/2026-09-22-briefing-structured.md`, `docs/pesquisa/roteiro-vendedores.md` (novo), `docs/pesquisa/entrevistas-vendedores.md` (novo).
- **Checklist de conclusão:**
  - [ ] `rg -c '^## Entrevista V[0-9]' docs/pesquisa/entrevistas-vendedores.md` → 3 ou mais
  - [ ] `rg -c '^- \[ \]' docs/audit/2026-09-22-briefing-structured.md` → 2 ou menos
  - [ ] Registro arquivado no caminho indicado, sem dado pessoal, e PR mergeada
  - [ ] Inventário atualizado: P-24 → resolvido (E147)
- **Evidência a anexar:** arquivo de registro sem dado pessoal e link da PR · **Rollback:** reverter a PR do registro · **Se travar:** regra 11.

### E148 — Mapa da jornada atual com esperas e responsáveis

- **Rastreio:** P-25
- **Onda / ordem:** onda 6 · depois de E144, E147 · paralelizável com E145, E146, E149
- **Objetivo de negócio:** sabe-se onde o pedido fica parado hoje.
- **Tipo:** coleta-evidência · **Risco:** R0 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** DP17
- **Contexto mínimo:** P-25 (critério 25 do plano de 23/09): Existe só a jornada recomendada (7 passos). Falta o mapa observado: docs/pesquisa/jornada-atual.md com etapa, sistema usado, dono por papel, tempo de espera e falha de contexto. Evidência: `docs/ESTRATEGIA_E_PESQUISA.md`.
- **Escopo — fazer:**
  1. PR de documentação: docs/pesquisa/jornada-atual.md com a tabela vazia das 7 etapas de ESTRATEGIA §7.
  2. Coleta com o dono: preencher com o comercial, usando as sessões de P-8 e P-24 (tempos e donos por papel).
- **Escopo — NÃO fazer:** Repositório público: não gravar nome, e-mail, telefone nem empresa de participante; usar códigos (C1, V1...), papel e segmento. Não inventar resultado de pesquisa nem marcar a etapa como done sem o arquivo de evidência.
- **Arquivos/objetos esperados:** `docs/pesquisa/jornada-atual.md` (novo).
- **Checklist de conclusão:**
  - [ ] `rg -c '^\/ ' docs/pesquisa/jornada-atual.md` → 9 ou mais (cabeçalho + 7 etapas)
  - [ ] Registro arquivado no caminho indicado, sem dado pessoal, e PR mergeada
  - [ ] Inventário atualizado: P-25 → resolvido (E148)
- **Evidência a anexar:** arquivo de registro sem dado pessoal e link da PR · **Rollback:** reverter a PR do registro · **Se travar:** regra 11.

### E149 — Ordem das ocasiões com dado agregado de vendas

- **Rastreio:** P-26
- **Onda / ordem:** onda 6 · depois de E146 · paralelizável com E148, E150, E151
- **Objetivo de negócio:** a vitrine destaca as ocasiões que mais vendem.
- **Tipo:** coleta-evidência · **Risco:** R0 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** DP17
- **Contexto mínimo:** P-26 (critério 26 do plano de 23/09): Ordem provisória aplicada no briefing sem dado real. Falta docs/pesquisa/prioridade-ocasioes.md cruzando oportunidades reais por ocasião (CRM), disponibilidade dos 8 SKUs e as (…). Evidência: `src/components/Storefront.tsx:2057-2062`.
- **Escopo — fazer:**
  1. Coleta com o dono: autorização e extração agregada do CRM (contagem por ocasião/segmento, sem cliente nem valor).
  2. PR de documentação: docs/pesquisa/prioridade-ocasioes.md com a ordem resultante e a fonte (período, critério).
  3. PR de front (só se a ordem mudar): reordenar `catalogCollections` em src/lib/catalog-library.ts e as opções em src/components/Storefront.tsx:2057-2062; ajustar tests/catalogs.spec.ts.
- **Escopo — NÃO fazer:** Não publicar valores, nomes de clientes nem volume financeiro no repositório público. Não criar coleções novas (D07/D08).
- **Arquivos/objetos esperados:** `src/lib/catalog-library.ts`, `src/components/Storefront.tsx`, `tests/catalogs.spec.ts`, `docs/pesquisa/prioridade-ocasioes.md` (novo).
- **Checklist de conclusão:**
  - [ ] `test -f docs/pesquisa/prioridade-ocasioes.md` → existe
  - [ ] `npm run test:catalog-library` → passa
  - [ ] Registro arquivado no caminho indicado, sem dado pessoal, e PR mergeada
  - [ ] Inventário atualizado: P-26 → resolvido (E149)
- **Evidência a anexar:** arquivo de registro sem dado pessoal e link da PR · **Rollback:** reverter a PR do registro · **Se travar:** regra 11.

### E150 — Oferta de entrada aceita pela operação, com mínimos e técnicas por peça

- **Rastreio:** P-27, P-45, P-101
- **Onda / ordem:** onda 6 · depois de E011 · paralelizável com E143, E149, E151
- **Objetivo de negócio:** o site só promete o que a operação consegue entregar.
- **Tipo:** coleta-evidência · **Risco:** R0 · **Esforço:** M · **Aprovação humana:** não
- **Decisão pendente:** DP18
- **Contexto mínimo:** P-27 (critério 27 do plano de 23/09): Homologar com a operação a oferta de entrada (produtos e serviços que ela consegue cumprir) e as exclusões. P-45 (critério 45 do plano de 23/09): Distinguir mínimo comercial, múltiplo de embalagem e mínimo de personalização, validando combinações no front. P-101 (critério 101 do plano de 23/09): Mapear técnicas e áreas de gravação reais por SKU do catálogo aprovado.
- **Escopo — fazer:**
  1. (P-27) PR de documentação: docs/OFERTA_DE_ENTRADA.md com os 8 SKUs, o que entra (peça, mínimo cadastrado) e o que fica fora (preço, prazo, estoque, variante, técnica, embalagem) conforme D02.
  2. (P-27) Coleta com o dono: aceite da operação registrado como aprovação da PR.
  3. (P-45) Coleta com o dono: tabela por SKU com mínimo de pedido, múltiplo e mínimo de gravação (os 8 SKUs).
  4. (P-45) PR de documentação: registrar a tabela em docs/OFERTA_DE_ENTRADA.md e a regra no docs/CONTRATO_CATALOGO_PUBLICO_V1.md.
  5. (P-101) Coleta com o dono: tabela dos 8 SKUs com técnica, área e limite, ou indicação da coluna na view pública da origem.
  6. (P-101) PR de documentação: registrar a tabela em docs/OFERTA_DE_ENTRADA.md com a fonte e a data.
- **Escopo — NÃO fazer:** Não ampliar a curadoria além dos 8 SKUs (D08). Não escrever no banco de origem.
- **Arquivos/objetos esperados:** `docs/CONTRATO_CATALOGO_PUBLICO_V1.md`, `docs/OFERTA_DE_ENTRADA.md` (novo).
- **Checklist de conclusão:**
  - [ ] `rg -c '^\/ (08255/93586/MA-02801/13845/KT-90231/KT-90455/KT-90307/CE-87001)' docs/OFERTA_DE_ENTRADA.md` → 8
  - [ ] `rg -c 'múltiplo' docs/CONTRATO_CATALOGO_PUBLICO_V1.md` → 1 ou mais
  - [ ] `rg -c 'Técnica' docs/OFERTA_DE_ENTRADA.md` → 1 ou mais
  - [ ] Registro arquivado no caminho indicado, sem dado pessoal, e PR mergeada
  - [ ] Inventário atualizado: P-27 → resolvido (E150)
- **Evidência a anexar:** arquivo de registro sem dado pessoal e link da PR · **Rollback:** reverter a PR do registro · **Se travar:** regra 11.
