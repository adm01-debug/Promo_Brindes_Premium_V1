# Decisões pendentes do dono — Promo Brindes Premium V1 (parte 2)

Continuação de [DECISOES_PENDENTES.md](DECISOES_PENDENTES.md).

### DP20 — Gravar os campos estruturados do pedido em colunas próprias antes de ligar o envio?

- **Itens afetados:** APV1-01, P-133
- **Opções:**
  - (A) Sim: reenvio a partir do banco sai completo.
  - (B) Não: telefone, data do evento e canal seguem dentro de um texto.
- **Recomendação:** (A). Hoje não há pedido gravado, então não há dado a migrar.
- **Etapas bloqueadas:** E106, E107 (outras 12 dependem delas)
- **Se não houver resposta:** preparar sem aplicar (E106).

### DP21 — Link para compartilhar a seleção com outra pessoa entra agora?

- **Itens afetados:** APV1-11
- **Opções:**
  - (A) Sim, com link que expira em 30 dias e pode ser revogado, sem dados do comprador.
  - (B) Depois: fica para o próximo ciclo.
- **Recomendação:** (B) até comparação e apresentação estarem no ar; depois (A).
- **Etapas bloqueadas:** E137, E138 (e mais 1 que depende delas)
- **Se não houver resposta:** não fazer (E137 a E139 bloqueadas).

### DP22 — Aceitar o custo de recuperação do banco antes de coletar contatos?

- **Itens afetados:** OBS-DBHARD-01
- **Opções:**
  - (A) No mínimo backup diário provado por uma restauração de ensaio.
  - (B) Recuperação pontual: mais segura, custo mensal maior.
- **Recomendação:** (A) antes de ligar a coleta; (B) no lançamento.
- **Etapas bloqueadas:** E128, E129 (e mais 1 que depende delas)
- **Se não houver resposta:** executar só a leitura do painel (E128).

### DP23 — Conceder aos agentes acesso de leitura à Vercel e acesso de gestão ao banco da vitrine? Ensaiar a volta de versão já?

- **Itens afetados:** OBS-DB-02, OBS-RELEASE-02, OBS-DEPLOY-01, P-192
- **Opções:**
  - (A) Sim, com token dedicado e restrito a este projeto: destrava a leitura da causa do bloqueio de deploy e as migrations.
  - (B) Não: o dono executa pessoalmente essas etapas.
- **Recomendação:** (A); ensaiar a volta agora, enquanto a prévia não tem cliente.
- **Etapas bloqueadas:** E005, E008, E127, E130–E132 (outras 11 dependem delas)
- **Se não houver resposta:** E005, E008, E127, E130 a E132 ficam bloqueadas.

### DP24 — Registro de quem publicou ou retirou cada peça: arquivo versionado ou histórico no banco?

- **Itens afetados:** OBS-FLUXO-02
- **Opções:**
  - (A) Arquivo versionado: sem mudança de banco.
  - (B) Tabela de histórico gravada pelo console: automático, exige migration.
- **Recomendação:** (A) agora.
- **Etapas bloqueadas:** E100
- **Se não houver resposta:** executar (A).

### DP25 — Nos dados para buscadores, a marca de cada peça é a do fabricante ou a Promo Brindes?

- **Itens afetados:** P-155
- **Opções:**
  - (A) Fabricante, quando a ficha aprovada confirmar.
  - (B) Promo Brindes como vendedora em todas.
- **Recomendação:** (A).
- **Etapas bloqueadas:** E079
- **Se não houver resposta:** omitir a marca até decidir.

### DP26 — A data "dados confirmados em" mostrada na ficha é a da última revisão editorial ou a da última conferência com o cadastro?

- **Itens afetados:** OBS-ORIGEM-03
- **Opções:**
  - (A) Última revisão editorial.
  - (B) Última conferência diária.
- **Recomendação:** (A).
- **Etapas bloqueadas:** E075
- **Se não houver resposta:** executar (A).

### DP27 — O Premium segue como sistema próprio, junta-se ao site Promo Brindes V1 ou é encerrado?

- **Itens afetados:** OBS-ESTR-01
- **Opções:**
  - (A) Segue como produto próprio: vale estimar fotografia, integração e operação.
  - (B) Junta-se ao V1 ou para: as ondas 5 a 7 deste plano perdem o sentido.
- **Recomendação:** decidir antes de aprovar custo (DP03, DP12, DP22).
- **Etapas bloqueadas:** nenhuma: os itens ficam fora das 200 etapas até a resposta
- **Se não houver resposta:** executar só as ondas 1 a 4, que valem em qualquer cenário.

### DP28 — Reabrir o que a decisão D02 deixou fora do MVP (variantes, kits, gravação, prazo e estoque, portal do cliente, confirmação por e-mail ou WhatsApp)?

- **Itens afetados:** P-94, P-97, P-102, P-105, P-106, P-107, P-108, P-110, P-119, P-126, APV1-08, APV1-17, APV1-18, APV1-19, APV1-20, SF-18, SF-20, SF-22, SF-24, SF-25
- **Opções:**
  - (A) Manter fora até o receptor comercial e a privacidade estarem provados.
  - (B) Reabrir algum item agora: cada um é um projeto próprio, com migration e contrato novos.
- **Recomendação:** (A).
- **Etapas bloqueadas:** nenhuma: os itens ficam fora das 200 etapas até a resposta
- **Se não houver resposta:** manter fora; nenhum código.

### DP29 — Reabrir preço público (D03)?

- **Itens afetados:** P-46, P-96, P-109, SF-23
- **Opções:**
  - (A) Manter "sob consulta" até existir a matriz de preço por peça aprovada pelo comercial.
  - (B) Publicar preço de entrada: exige quantidade, impostos, frete e validade por peça.
- **Recomendação:** (A).
- **Etapas bloqueadas:** nenhuma: os itens ficam fora das 200 etapas até a resposta
- **Se não houver resposta:** manter fora.

### DP30 — Reabrir o envio de logotipo e arquivos (D04)?

- **Itens afetados:** P-103, P-104, P-145, APV1-30
- **Opções:**
  - (A) Manter fora até haver contrato, armazenamento privado, prazo de guarda e verificação de arquivo aprovados.
  - (B) Reabrir: projeto próprio de segurança e privacidade.
- **Recomendação:** (A).
- **Etapas bloqueadas:** nenhuma: os itens ficam fora das 200 etapas até a resposta
- **Se não houver resposta:** manter fora.

### DP31 — Reabrir a medição de uso (D06)?

- **Itens afetados:** P-160, P-167, P-196, APV1-24, OBS-OBSERV-03
- **Opções:**
  - (A) Manter desligada até a política de privacidade aprovada; depois, só contagem própria sem identificador.
  - (B) Ligar ferramenta de terceiros.
- **Recomendação:** (A).
- **Etapas bloqueadas:** nenhuma: os itens ficam fora das 200 etapas até a resposta
- **Se não houver resposta:** manter desligada.

### DP32 — Liberar a indexação nos buscadores (D07)?

- **Itens afetados:** P-156, P-159, SF-30
- **Opções:**
  - (A) Manter fora dos buscadores até domínio, direitos, privacidade e lançamento.
  - (B) Liberar antes: expõe prévia sem direitos de imagem provados.
- **Recomendação:** (A).
- **Etapas bloqueadas:** nenhuma: os itens ficam fora das 200 etapas até a resposta
- **Se não houver resposta:** manter noindex; E080 só prepara a exclusão da área interna.

### DP33 — Expandir a curadoria além de 8 peças e criar filtros de material (D08)?

- **Itens afetados:** P-198, P-85, APV1-05, SF-21, OBS-CATALOGO-01, OBS-CATALOGOS-01
- **Opções:**
  - (A) Manter 8 peças até o primeiro ciclo comercial medido.
  - (B) Expandir: exige paginação das coleções, busca no banco e filtro de material.
- **Recomendação:** (A).
- **Etapas bloqueadas:** nenhuma: os itens ficam fora das 200 etapas até a resposta
- **Se não houver resposta:** manter congelado; E089 só mede o limite.

### DP34 — Lançar a versão comercial (D01)?

- **Itens afetados:** P-194, P-195, P-197, P-200
- **Opções:**
  - (A) Só com os 13 requisitos comprovados.
  - (B) Lançar aceitando requisito sem prova.
- **Recomendação:** (A).
- **Etapas bloqueadas:** nenhuma: os itens ficam fora das 200 etapas até a resposta
- **Se não houver resposta:** manter a prévia técnica.

### DP35 — Extras do console e das coleções: reordenar peças pelo console, botão "replicar agora", coleção em versão para imprimir?

- **Itens afetados:** OBS-CONSOLE-03, OBS-CONSOLE-04, OBS-CATALOGOS-02
- **Opções:**
  - (A) Não agora: com 8 peças, a ordem por PR e o disparo pelo GitHub bastam.
  - (B) Fazer: exige função nova no banco e a chave de leitura da gestão no servidor do site.
- **Recomendação:** (A).
- **Etapas bloqueadas:** nenhuma: os itens ficam fora das 200 etapas até a resposta
- **Se não houver resposta:** não fazer.

### DP36 — Quem do comercial fornece as dúvidas reais e aprova os guias de técnica e planejamento?

- **Itens afetados:** P-157, OBS-CATALOGOS-03
- **Opções:**
  - (A) Um responsável nomeado e um guia piloto antes dos outros.
  - (B) Adiar os guias.
- **Recomendação:** (A).
- **Etapas bloqueadas:** E169
- **Se não houver resposta:** E169 bloqueada.

### DP37 — Quem assina a revisão de segurança de abertura e aceita os riscos que sobram?

- **Itens afetados:** P-150, OBS-AMEACAS-01
- **Opções:**
  - (A) O dono, com parecer do responsável técnico, registrado em docs/audit/.
  - (B) Ninguém: o requisito fica sem aceite formal.
- **Recomendação:** (A).
- **Etapas bloqueadas:** E133
- **Se não houver resposta:** E133 bloqueada; E058 atualiza só o documento.
