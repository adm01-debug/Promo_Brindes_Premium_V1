# Plano de execução em 200 etapas — Promo Brindes Premium V1

## 1. Cabeçalho

- **Sistema:** Promo Brindes Premium V1 (vitrine de curadoria de brindes premium), repositório `adm01-debug/Promo_Brindes_Premium_V1`, branch base `main`.
- **Auditoria usada:** o repositório não tem um documento "planejado × não executado". A fonte equivalente, e a mais completa, é o próprio plano de 200 critérios do projeto, `src/lib/plan.json` (revisão `2026-09-23-decision-1`, feita no commit `e4c1031`; espelhado em `docs/PLANO_200_ETAPAS.md` e explicado em `docs/REVISAO_EXAUSTIVA_PLANO.md`), que marcava 116 concluídos, 41 parciais e 43 pendentes. Somam-se a ele `docs/BACKLOG_APROVEITAMENTO_V1.csv` (32 linhas, estado de 28/11/2026), `docs/BACKLOG_SUPER_FILTRO.csv` (30 linhas), `docs/governance/release-governance.json` (8 decisões e 13 requisitos de lançamento, todos bloqueados) e os demais documentos de `docs/` e o `README.md`, lidos como promessas a conferir.
- **HEAD conferido:** `330c7aa` (main de 30/11/2026, PR #33), reconferido em 31/12/2026. A fonte principal é de três meses antes: cada item foi reconferido no código de hoje, e o que já foi entregue saiu como "resolvido".
- **Itens:** 226 no inventário · 159 em etapas · 44 só com decisão do dono · 23 excluídos (21 resolvidos, 2 obsoletos). Outros 110 critérios do plano antigo seguem concluídos e não viraram item.
- **Etapas:** 200 · **Ondas:** 7, mais preparação e fechamento · **Decisões do dono:** 37 · **Etapas R3:** 44 · **Etapas que pedem o sim do dono antes de aplicar:** 47.
- **Por que 200 e não menos:** os 159 itens com etapa pedem trabalho de natureza diferente (código, banco em dois tempos, painel, documento, coleta com pessoas) e nenhuma etapa junta assuntos distintos numa mesma PR. Nenhuma etapa foi criada para completar o número: toda etapa cita pelo menos um item do inventário.
- **Não verificado em 31/12/2026, e por quê:** painel da Vercel (o acesso ao time foi recusado), banco da vitrine e banco de origem (sem acesso de leitura aos dois nesta conferência), o site no ar (nenhuma requisição foi feita) e a suíte de testes (não foi executada localmente; o resultado vem dos registros da verificação automática). As etapas E002 a E005 começam por essas leituras.
- **Contexto que não é escopo:** a PR #37 (aberta) traz `docs/AUDITORIA_TECNICA.md`, a auditoria técnica de 25/12. É outro trabalho; serviu só para cruzar achados. As decisões D01 a D08 de 23/09 continuam valendo neste plano.
- **Como o plano está dividido:** este arquivo traz resumo, regras e mapa; as decisões estão em [`DECISOES_PENDENTES.md`](DECISOES_PENDENTES.md) e [`DECISOES_PENDENTES-2.md`](DECISOES_PENDENTES-2.md); as 200 etapas ficam em `etapas/`, por onda, cada arquivo com o diagrama de dependências; a matriz e os excluídos em [`MATRIZ_RASTREABILIDADE.md`](MATRIZ_RASTREABILIDADE.md); o controle de andamento é [`plano_200_etapas.csv`](plano_200_etapas.csv).

## 2. Resumo para o dono

O site está no ar como prévia privada, mas duas coisas pararam em dezembro: desde 03/12 nenhuma mudança consegue entrar (a verificação automática reprova toda PR por causa de um teste com data vencida, e 17 PRs estão na fila) e desde 12/12 a conferência diária da vitrine com o cadastro de produtos falha sem avisar ninguém.

1. **Voltar a publicar e a conferir o catálogo:** Mudanças voltam a entrar no site e a vitrine volta a ser conferida com o cadastro todo dia, com aviso quando parar.
2. **Aterrissar o que já está pronto:** As funções paradas em PR desde novembro chegam ao site, uma por vez.
3. **Documentos que dizem o contrário do sistema:** README, contratos e auditorias voltam a descrever o que está no ar.
4. **Lacunas pequenas de produto, console e testes:** Ajustes de filtro, ficha, console e testes que não dependem de decisão grande.
5. **Caminho do pedido até o comercial, privacidade e operação:** O pedido fica completo no banco, é reenviado sozinho, pode ser apagado e a operação passa a ser avisada.
6. **Evidências com pessoas:** Pesquisa, direitos de imagem e aprovações que só pessoas podem dar ficam registradas.
7. **Homologação, pilotos e requisitos de lançamento:** Ambiente de teste, pilotos e os treze requisitos de lançamento com prova.

O fechamento atualiza os documentos de origem e refaz a conferência. De você dependem 37 decisões, todas com recomendação, e o sim antes de cada uma das 47 etapas que mexem em banco, painel, CI ou PR de outro agente.

## 3. Decisões pendentes

As 37 decisões, com opções, recomendação, etapas bloqueadas e o que acontece sem resposta, estão em [`DECISOES_PENDENTES.md`](DECISOES_PENDENTES.md) (DP01 a DP19) e [`DECISOES_PENDENTES-2.md`](DECISOES_PENDENTES-2.md) (DP20 a DP37). As cinco que mais destravam:

- **DP17** — Pesquisa com pessoas: quem participa e como acessam a prévia? Recomendação: (A), aproveitando o mesmo encontro para vários testes. Trava 18 etapas diretamente e outras 4 por dependência.
- **DP23** — Conceder aos agentes acesso de leitura à Vercel e acesso de gestão ao banco da vitrine? Ensaiar a volta de versão já? Recomendação: (A); ensaiar a volta agora, enquanto a prévia não tem cliente. Trava 6 etapas diretamente e outras 11 por dependência.
- **DP03** — Criar um ambiente de homologação com banco próprio e definir o domínio comercial? Recomendação: (A), aprovando o custo antes. O domínio pode ser informado depois; a homologação é o que destrava. Trava 8 etapas diretamente e outras 7 por dependência.
- **DP19** — Reenvio de pedidos: quantas tentativas, quem opera a conciliação e onde se mede o prazo de atendimento? Recomendação: (A). Trava 6 etapas diretamente e outras 9 por dependência.
- **DP20** — Gravar os campos estruturados do pedido em colunas próprias antes de ligar o envio? Recomendação: (A). Hoje não há pedido gravado, então não há dado a migrar. Trava 2 etapas diretamente e outras 12 por dependência.

Antes de aprovar qualquer custo (DP03, DP12, DP22), responda a **DP27**: o Premium segue como sistema próprio? As ondas 5 a 7 só fazem sentido se a resposta for sim. E duas respostas curtas destravam o que parou em dezembro: **DP04** (o que fazer com a peça que para a conferência diária, depois da E004) e **DP06** (fechar as PRs duplicadas).

## 4. Regras globais de execução

1. Uma etapa por vez por agente. Marque no CSV `em andamento — <agente> — <data/hora>` antes de começar; não pegue etapa já marcada por outro.
2. Antes de começar, liste as PRs abertas. Se houver PR aberta tocando os mesmos arquivos, pare e reporte.
3. Branch nova a partir da `main` atualizada: `claude/<tipo>-E<NNN>-<slug>-<AAMMDD-HHMM>` (tipo = fix, feat, chore ou infra). Nunca commit na `main`. Nunca escrever em branch de outro agente: as PRs #20 a #37 são de outras sessões e só podem ser lidas; o conteúdo delas é reaplicado em PR nova.
4. Diff mínimo: só o que a etapa pede. Achou outro problema? Anote em "Achados fora de escopo" e não corrija.
5. Commits curtos em PT-BR com prefixo (`fix:`, `feat:`, `chore:`, `infra:`; o histórico do repositório também usa `docs:` e `test:`). PR com a etapa, os IDs, a causa e o que foi verificado de verdade.
6. Risco R3 (banco, dado, permissão, segredo, workflow de CI, painel, custo, arquitetura): abra a PR com a volta escrita e **não faça o merge nem aplique** sem a aprovação do dono registrada (quem e quando).
7. Nunca afirme que testou o que não rodou. Sem prova, marque `não verificado — motivo`.
8. Ao concluir, marque os checkboxes, anexe as evidências, atualize a matriz e o status no CSV (`✅ concluída`, `⛔ bloqueada — motivo`, `↩️ revertida`, `🔄 revalidar`).
9. O `AGENTS.md` e as restrições do dono prevalecem sobre este plano. A principal: o banco de gestão de produtos (origem) é **somente leitura** para este projeto; nenhuma etapa escreve, testa escrita ou altera permissão lá. O que precisa mudar na origem vira pedido ao responsável por ela.
10. O retrato é de 31/12/2026 no HEAD `330c7aa`. Reconfirme a evidência do item na `main` do dia antes de mexer; se já foi resolvido, feche como `resolvido por terceiros` com a prova. Número de linha vale para esse HEAD: se a linha andou, procure pelo trecho.
11. Travou por acesso, erro ou dependência: escreva o erro exato na etapa, marque `⛔ bloqueada` e pare. Não pule a dependência nem amplie o escopo.
12. Banco da vitrine: mudança só por migration em PR, com teste de banco e instrução de volta. Preparar e aplicar são etapas separadas; a aplicação (`npm run db:migrate`) só acontece com o sim do dono, e duas migrations nunca andam em paralelo.
13. Merge na `main` publica o site pela Vercel. "Publicado" se confirma pelo status da Vercel no commit, não por resposta 200. Em 31/12/2026 não havia publicação registrada desde 04/12 (E005 e E008 tratam disso).
14. As decisões D01 a D08 de 23/09 continuam valendo: prévia privada sem indexação, sem coleta de contato, sem envio de pedido ao comercial, sem preço, sem upload e com oito peças. Nenhuma etapa liga envio, coleta, medição ou indexação em produção; o que as etapas preparam fica desligado até a decisão correspondente (DP01, DP02 e DP28 a DP34).
15. O repositório é público. Segredo, dado pessoal e detalhe de falha aberta não entram em plano, commit ou PR; onde a etapa diz "detalhe só no item da fonte", use o item e fale com o dono. De variável de ambiente, registre só o nome.
16. Etapa com decisão pendente fica bloqueada até a resposta, exceto a parte descrita em "Se não houver resposta".
17. Etapa de coleta com pessoas: o agente prepara o roteiro e registra o que a pessoa trouxer. Não inventa resultado de pesquisa, aprovação ou licença, e registra participantes por código, sem nome, e-mail, telefone ou empresa.
18. Os resultados das etapas de verificação vão para `docs/plano-execucao-2026-12-25/EXECUCAO.md`, criado na E001.
19. `⚠️ confirmar` marca o que não foi conferido no código: confirme antes de usar. `(novo)` marca arquivo que a etapa cria.
20. Em máquina local, trabalhe em worktree no caminho que o `AGENTS.md` manda; sessão de nuvem usa só branch nova.

## 5. Mapa de ondas

| Onda | Objetivo | Etapas | Depende de | Paralelismo |
| --- | --- | --- | --- | --- |
| Preparação | Confirmar o retrato de hoje, os acessos e as causas das duas paradas. | E001–E005 | nenhuma | 0 com par paralelo, 5 só em sequência |
| 1. Voltar a publicar e a conferir o catálogo | Mudanças voltam a entrar no site e a vitrine volta a ser conferida com o cadastro todo dia, com aviso quando parar. | E006–E024 | preparação | 13 com par paralelo, 6 só em sequência |
| 2. Aterrissar o que já está pronto | As funções paradas em PR desde novembro chegam ao site, uma por vez. | E025–E046 | preparação, onda 1 | 16 com par paralelo, 6 só em sequência |
| 3. Documentos que dizem o contrário do sistema | README, contratos e auditorias voltam a descrever o que está no ar. | E047–E070 | preparação, onda 1 | 20 com par paralelo, 4 só em sequência |
| 4. Lacunas pequenas de produto, console e testes | Ajustes de filtro, ficha, console e testes que não dependem de decisão grande. | E071–E104 | preparação, onda 1, onda 2, onda 3 | 28 com par paralelo, 6 só em sequência |
| 5. Caminho do pedido até o comercial, privacidade e operação | O pedido fica completo no banco, é reenviado sozinho, pode ser apagado e a operação passa a ser avisada. | E105–E142 | preparação, onda 1, onda 2, onda 3, onda 4 | 24 com par paralelo, 14 só em sequência |
| 6. Evidências com pessoas | Pesquisa, direitos de imagem e aprovações que só pessoas podem dar ficam registradas. | E143–E176 | preparação, onda 1, onda 3, onda 4, onda 5 | 29 com par paralelo, 5 só em sequência |
| 7. Homologação, pilotos e requisitos de lançamento | Ambiente de teste, pilotos e os treze requisitos de lançamento com prova. | E177–E190 | onda 1, onda 4, onda 5, onda 6 | 10 com par paralelo, 4 só em sequência |
| Fechamento | Documentos reconciliados, inventário fechado e relatório ao dono. | E191–E200 | onda 2, onda 3, onda 4, onda 5, onda 6, onda 7 | 0 com par paralelo, 10 só em sequência |

```mermaid
graph LR
  O0[Preparação E001-E005] --> O1[1. Publicar e conferir]
  O1 --> O2[2. Aterrissar PRs]
  O0 --> O3[3. Documentos]
  O1 --> O3
  O2 --> O4[4. Lacunas pequenas]
  O1 --> O4
  O1 --> O5[5. Pedido, privacidade, operação]
  O3 --> O5
  O1 --> O6[6. Evidências com pessoas]
  O4 --> O6
  O5 --> O7[7. Homologação e lançamento]
  O6 --> O7
  O7 --> O8[Fechamento E191-E200]
```

Uma etapa pode começar assim que as dependências dela fecharem, mesmo que outra da onda anterior esteja bloqueada por decisão. As ondas 1 a 7 terminam com uma etapa de verificação. Etapas marcadas como paralelas não tocam os mesmos arquivos. O diagrama etapa a etapa está no primeiro arquivo de cada onda.

## 6. As 200 etapas

- Preparação: [E001 a E005](etapas/onda-0-preparacao.md) (0 R3)
- Onda 1: Voltar a publicar e a conferir o catálogo: [E006 a E014](etapas/onda-1-publicar-e-conferir-1.md), [E015 a E024](etapas/onda-1-publicar-e-conferir-2.md) (7 R3)
- Onda 2: Aterrissar o que já está pronto: [E025 a E031](etapas/onda-2-aterrissar-prs-1.md), [E032 a E038](etapas/onda-2-aterrissar-prs-2.md), [E039 a E046](etapas/onda-2-aterrissar-prs-3.md) (7 R3)
- Onda 3: Documentos que dizem o contrário do sistema: [E047 a E058](etapas/onda-3-documentos-1.md), [E059 a E070](etapas/onda-3-documentos-2.md) (0 R3)
- Onda 4: Lacunas pequenas de produto, console e testes: [E071 a E077](etapas/onda-4-lacunas-pequenas-1.md), [E078 a E085](etapas/onda-4-lacunas-pequenas-2.md), [E086 a E094](etapas/onda-4-lacunas-pequenas-3.md), [E095 a E104](etapas/onda-4-lacunas-pequenas-4.md) (3 R3)
- Onda 5: Caminho do pedido até o comercial, privacidade e operação: [E105 a E113](etapas/onda-5-pedido-privacidade-operacao-1.md), [E114 a E123](etapas/onda-5-pedido-privacidade-operacao-2.md), [E124 a E133](etapas/onda-5-pedido-privacidade-operacao-3.md), [E134 a E142](etapas/onda-5-pedido-privacidade-operacao-4.md) (18 R3)
- Onda 6: Evidências com pessoas: [E143 a E150](etapas/onda-6-evidencias-com-pessoas-1.md), [E151 a E158](etapas/onda-6-evidencias-com-pessoas-2.md), [E159 a E167](etapas/onda-6-evidencias-com-pessoas-3.md), [E168 a E176](etapas/onda-6-evidencias-com-pessoas-4.md) (3 R3)
- Onda 7: Homologação, pilotos e requisitos de lançamento: [E177 a E183](etapas/onda-7-homologacao-e-lancamento-1.md), [E184 a E190](etapas/onda-7-homologacao-e-lancamento-2.md) (6 R3)
- Fechamento: [E191 a E200](etapas/onda-8-fechamento.md) (0 R3)

## 7. Matriz de rastreabilidade e excluídos

Em [`MATRIZ_RASTREABILIDADE.md`](MATRIZ_RASTREABILIDADE.md): cada item em aberto com fonte, classe, risco e as etapas ou a decisão que o resolvem; cada excluído com o motivo; e a seção "Achados fora de escopo", vazia, para os executores.

## 8. Fontes e datas

| Fonte | Data | Itens que gerou |
| --- | --- | --- |
| `src/lib/plan.json` + `docs/PLANO_200_ETAPAS.md` + `docs/REVISAO_EXAUSTIVA_PLANO.md` | 23/09/2026 | 90 (P-n) |
| `docs/BACKLOG_APROVEITAMENTO_V1.csv` + `docs/AUDITORIA_COMPARATIVA_PROMO_BRINDES_V1.md` | 28/11/2026 | 33 (APV1-n, V1-Gn) |
| `docs/BACKLOG_SUPER_FILTRO.csv` + `docs/AUDITORIA_SUPER_FILTRO.md` | novembro de 2026 | 30 (SF-n) |
| Demais documentos de `docs/`, `README.md`, `docs/governance/release-governance.json`, PRs abertas #20 a #37 e registros das rotinas automáticas | 22/09 a 31/12/2026 | 73 (OBS-…) |

## 9. Autoverificação

- [x] Fontes lidas por inteiro (seção 8) e cada item reconferido no código do HEAD `330c7aa`.
- [x] 200 etapas, numeradas de E001 a E200: E001 a E005 de preparação, sete ondas que terminam em etapa de verificação e E191 a E200 de fechamento.
- [x] Toda etapa cita pelo menos um ID do inventário. Cobertura: 159 itens em etapas + 44 só com decisão + 23 excluídos = 226. Órfãos: 0.
- [x] Nenhuma etapa depende de etapa posterior; toda dependência existe.
- [x] As 44 etapas R3 pedem aprovação humana e têm rollback; mudança de banco está sempre em duas etapas (preparar e aplicar).
- [x] Os 200 pares marcados como paralelos estão na mesma onda, não tocam os mesmos arquivos e não dependem um do outro.
- [x] Toda etapa tem os 16 campos do formato, ao menos 3 itens de checklist e nenhum item subjetivo.
- [x] As 37 decisões têm opções, recomendação, etapas bloqueadas e o que vale sem resposta; nenhuma foi tomada no lugar do dono.
- [x] Nada foi executado: nenhum código, banco, workflow, painel ou PR de terceiros foi alterado. Esta entrega só acrescenta os arquivos desta pasta.
- [x] Sem valor de segredo, dado pessoal ou roteiro de falha aberta (varredura automática nos 30 arquivos).
- [x] Entregáveis: `PLANO_200_ETAPAS.md`, `plano_200_etapas.csv` (200 linhas, 16 colunas), diagrama de dependências por onda, matriz de rastreabilidade, apêndice de excluídos e seção "Achados fora de escopo" vazia.
- [ ] Não verificado em 31/12/2026: painel da Vercel, os dois bancos, o site no ar e a execução local dos testes (motivos na seção 1). `⚠️ confirmar` marca 15 etapas cujo arquivo exato só se confirma na execução.

A conferência automática do plano rodou 37 verificações, com 0 falhas.

## 10. Achados fora de escopo

_Vazio neste arquivo; os executores anotam na seção de mesmo nome da matriz._
