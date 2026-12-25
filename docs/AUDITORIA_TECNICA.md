# Auditoria técnica: Promo Brindes Premium V1

Data: 25/12/2026 · Commit auditado: `330c7aa` (`main`, 30/11/2026), o mesmo que está em produção · Somente leitura: nada foi corrigido.

**Nota geral: 6,5 de 10** (ponderada). É o primeiro scorecard deste sistema; não há nota anterior para comparar.

**Em uma frase:** o código é cuidadoso para uma prévia, mas a operação parou sem ninguém ser avisado: desde dezembro nenhuma mudança consegue entrar no ar e o catálogo não é mais conferido contra o cadastro de produtos.

**As três lacunas mais graves**

1. **Nenhuma mudança consegue entrar no ar desde 02/12.** Um teste usa a data fixa 01/12/2026 como "data futura". Ela venceu, o teste reprova e a verificação é obrigatória: 16 de 16 execuções reprovadas, 16 PRs paradas (CI-01).
2. **O catálogo deixou de ser conferido em 12/12.** A rotina diária falhou 14 vezes seguidas porque um dado do cadastro saiu do padrão esperado, e a mensagem não diz qual produto nem qual campo. Ninguém é avisado (INT-01, OBS-01).
3. **O caminho do pedido ainda não está pronto para receber cliente.** "Reenfileirar" no console não reenvia nada (NEG-01), o console tem uma única senha para todos, sem registro de quem fez o quê (AUT-01, AUT-02), e não há prazo nem forma de apagar dados de contato (LGPD-01). Hoje o envio está desligado, então nada se perdeu.

**Como ler:** notas de 0 a 10. Prioridades: 🔴 Quick win (1 a 3 dias), 🟠 Sprint 1 (1 a 2 semanas), 🟡 Sprint 2 (2 a 4 semanas), 🟢 Backlog. O pedido cita 22 dimensões e descreve 20; as 20 descritas foram auditadas. O que não pôde ser conferido está marcado **NÃO VERIFICADO** ou **NÃO AUDITÁVEL**, com o motivo. Nenhum segredo é reproduzido. Os trechos de código das ações são propostas: não foram executados.

---

## 1. Inventário do sistema (Fase 0)

| Item | Situação em 25/12/2026 |
| --- | --- |
| O que é | Vitrine de presentes corporativos: 8 produtos escolhidos a dedo, coleções, seleção e pedido de orçamento ("briefing"). Sem preço e sem checkout. Prévia técnica: o lançamento comercial está adiado e os 13 requisitos de lançamento constam como `blocked` em `docs/governance/release-governance.json` |
| Repositório | `adm01-debug/Promo_Brindes_Premium_V1`, público, criado em 20/09/2026, sem licença. `main` protegida; 18 outras branches; 16 PRs abertas; 20 mescladas; 0 issues |
| Tamanho | 231 arquivos versionados; 28,7 mil linhas em `src`, `scripts`, `tests` e `supabase` (4.512 são do JSON do plano) |
| Stack | Next.js 16.4.6 (App Router), React 19.3, TypeScript 5.9 estrito, Node 24. 6 dependências de produção |
| Páginas | `/`, `/catalogos`, `/catalogos/[slug]`, `/produtos/[slug]`, `/privacidade`, `/planejamento` (desligada na Vercel), `/operacoes`, mais `robots` e `sitemap` |
| API | `GET /api/catalog`; `GET` e `POST /api/briefings`; `POST` e `DELETE /api/operacoes/sessao`; `GET /api/operacoes/dados`; `POST /api/operacoes/acoes` |
| Banco | PostgreSQL no Supabase, projeto próprio `whwloseshzraipljisqo`, 5 tabelas, 16 migrations, 1 rotina no `pg_cron`. Sem Edge Functions e sem SDK: o site fala com o PostgREST por `fetch` |
| Origem do catálogo | Promo Gifts V4 (`doufsxqlfjyuvxuezpln`), só leitura, pela view `v_products_public` |
| Automação | 3 workflows: `quality.yml` (check `verify`), `database.yml` (check `test`), `catalog-source-guard.yml` (diário, 11:17 UTC) |
| Testes | 153 de lógica, 243 de navegador (81 × Chromium, Firefox e WebKit), 120 asserções de banco |
| Hospedagem | Vercel, 1 região (`iad1`), protegida por login da Vercel, sem domínio próprio, `noindex` |
| Último deploy | 30/11/2026, commit `330c7aa`, pronto. Produção igual à `main` |
| Integrações desligadas | Envio do briefing (`GET /api/briefings` ao vivo responde `{"configured":false}`), análise de audiência |
| Sem ligação com | n8n, Bitrix24, Evolution API, Resend, Sentry (nenhuma chamada no código) |

**Caminho dos dados**

```mermaid
flowchart LR
  G[(Promo Gifts V4<br/>só leitura)] -->|rotina diária<br/>parada desde 12/12| W[GitHub Actions]
  W --> B[(Banco do Premium<br/>5 tabelas)]
  V[Visitante] --> S[Site Next.js]
  S -->|/api/catalog| B
  S -->|/api/briefings<br/>desligado| B
  S -.->|webhook assinado<br/>sem destino| R[Receptor comercial]
  O[Console /operacoes<br/>1 senha] --> B
```

**O que foi medido e onde**

| Medição | Resultado |
| --- | --- |
| Verificações do CI desde 02/12 | 16 execuções de `quality.yml`, 16 reprovadas. Última aprovada: `main` em 30/11 |
| Causa nas PRs | Lida no log das PRs 29 e 30: `tests/storefront.spec.ts:427` nos três navegadores. A PR 29 só altera um CSV. As PRs 34 e 36 reprovam antes, na etapa de tipos e plano. As outras 12 não foram abertas uma a uma. A PR deste relatório reprovou no mesmo teste, em 25/12 |
| Reprovação intermitente do check `test` | Vista em 25/12 às 08:55:01 UTC: a limpeza do `pg_cron` roda a cada 5 minutos e entrou no meio do teste de manutenção (3 de 120 asserções) |
| Rotina do catálogo | 14 falhas agendadas seguidas, 12/12 a 24/12; último sucesso 11/12 |
| Resposta da origem em 24/12 | Registro do banco do Promo Gifts: HTTP 200, `0-7/8`. Os 8 produtos chegaram; o que reprovou foi o conteúdo |
| Erros em produção, 7 dias | 0 registrados pela Vercel |
| Vulnerabilidades em dependências de produção | 0 (`npm audit` no CI, 24/12) |
| Segredos no histórico | 144 commits de todas as branches e PRs varridos por padrões de chave, token, senha em URL e endereço de conector: nenhum achado real. Alertas de segredo do GitHub: 0 |
| Arquivos públicos do CI | 0 artefatos disponíveis no momento da consulta |

**NÃO AUDITÁVEL nesta rodada:** o banco ao vivo do Premium (migrations aplicadas, rotina do `pg_cron`, contagem de linhas, backup, logs). Tentei o conector geral do Supabase, que lista 0 projetos, e os conectores de produtos, financeiro e clientes, que apontam para outros bancos. O que se afirma sobre o banco vem do código, do check `test` e do levantamento de 26/11 em `docs/CONSOLE_DE_OPERACAO.md:223`.

---

## 2. Análise por dimensão

### 1. Arquitetura · peso 2 · nota 7,0

**Justificativa:** separação clara entre catálogo de origem, banco da vitrine e site, com contrato explícito em cada fronteira. Perde pontos pela falta de um processo de entrega independente do navegador e por uma dependência invertida.

**Evidências**
- Origem fixada em um único projeto e só com `GET`: `scripts/lib/catalog-source.mjs:1-5,57-79`.
- Banco dedicado, com host aprovado conferido antes de cada uso: `src/lib/site-database.ts:39-53`.
- Entrega do briefing só acontece dentro do `POST` do visitante: `src/app/api/briefings/route.ts:451-524`.
- Código do site importa um script de linha de comando: `src/lib/operations-console.ts:16` e o cast forçado em `:435`.
- A tela principal concentra tudo em um componente de 2.402 linhas: `src/components/Storefront.tsx:108`.

**Gaps para 10:** processo de entrega próprio com nova tentativa; regra de publicação em `src/lib`; dividir a tela principal; registro das decisões de arquitetura; definição do que separa o Premium do Promo Brindes V1.

**Ações:** NEG-01, ARQ-01, MAN-01, PRO-02.

### 2. Autenticação · peso 3 · nota 5,0

**Justificativa:** o visitante não tem conta, então a dimensão trata do console `/operacoes`, que lê contatos e altera o catálogo. A implementação da sessão é correta; o modelo, uma senha para todos, é fraco.

**Evidências**
- Bom: senha mínima de 32 caracteres e console desligado por padrão (`src/lib/console-access.mjs:18-22`); comparação em tempo constante (`:50,58`); cookie `HttpOnly`, `SameSite=Strict`, 8 horas (`:86-97`); conferência de origem no login (`src/app/api/operacoes/sessao/route.ts:21`).
- Falta limite de tentativas e registro de falha no login: `src/app/api/operacoes/sessao/route.ts:29-31`.
- Sair só apaga o cookie do navegador; a sessão copiada segue valendo até expirar: `sessao/route.ts:41-51` com `console-access.mjs:41-51`.
- Não há usuário individual nem segundo fator em nenhum arquivo do console.
- Atenuante medido: o site inteiro está atrás do login da Vercel. Essa proteção não cobre domínio próprio, então some no lançamento se nada mudar.

**Gaps para 10:** contas individuais com segundo fator, limite de tentativas, revogação de sessão e alerta de login recusado.

**Ações:** AUT-01, AUT-03.

### 3. Autorização · peso 3 · nota 7,5

**Justificativa:** no banco, o acesso é mínimo e testado. Na aplicação existe um único nível: quem entra no console pode tudo.

**Evidências**
- RLS ligado nas 5 tabelas: `20260922110900:21,48`, `20260922142000:12`, `20261126140000:40`, `20261126170000:48`.
- A única política aberta mostra só item publicado e dentro da janela: `20260922221500_add_catalog_publication_window.sql:18`.
- Privilégios padrão revogados para tabelas, sequências e funções: `20260923071500_harden_default_privileges.sql:4-8`.
- Permissões cobertas por testes: `supabase/tests/database/premium_default_privileges.test.sql` (11) e `premium_access_and_idempotency.test.sql` (33).
- Todas as ações passam pelo mesmo portão, sem papel: `src/app/api/operacoes/acoes/route.ts:19-31` e `src/lib/operations-console.ts:644-664`.
- 14 variáveis de uma integração Vercel e Supabase, só em produção, incluem chave de serviço e senha do banco e não têm uso no código. A nota de 22/09 já as apontava (`docs/audit/2026-09-22-release-operations.md`).

**Gaps para 10:** papéis (ver, editar catálogo, tratar contatos) e remoção das credenciais sem uso.

**Ações:** AUT-01, SEG-01.

### 4. Banco de dados · peso 2 · nota 7,5

**Justificativa:** esquema pequeno, com restrições fortes e reconstrução completa no CI. Falta prova de recuperação e os tipos são escritos à mão.

**Evidências**
- 44 restrições de conteúdo e 5 de unicidade nas 5 tabelas (`docs/CONSOLE_DE_OPERACAO.md:217`); exemplos em `20260922110900:8-15,32-43`.
- Índices para as consultas reais: contatos por data (`20260922110900:47`), fila pendente (`20260922120000:11`), janela de publicação (`20260922221500:13`).
- O check `test` recria o banco do zero, roda 120 asserções e o teste de concorrência (`.github/workflows/database.yml:35`); aprovado em 30/11 e nas PRs de 24/12.
- Os 16 arquivos estavam registrados no banco em 26/11 (`docs/CONSOLE_DE_OPERACAO.md:223`). Situação de hoje: NÃO VERIFICADO.
- Telefone do cliente vai dentro do campo livre `message`: `src/lib/briefing.ts:275`. Não dá para buscar nem apagar só ele.
- A senha do banco é passada como argumento de linha de comando, visível na lista de processos: `scripts/push-site-migrations.mjs:18-27`.

**Gaps para 10:** restauração ensaiada, coluna própria para telefone, tipos gerados, conferência automática entre migrations do repositório e do banco.

**Ações:** BAN-01, BAN-02, TIP-01, SEG-04.

### 5. CI/CD · peso 1 · nota 4,5

**Justificativa:** o desenho é bom e exigente. O resultado é ruim: há 23 dias a verificação reprova tudo, inclusive mudança de documentação, e ninguém percebeu que a causa era o próprio teste.

**Evidências**
- Data fixa vencida: `tests/storefront.spec.ts:431-432`; o campo recusa data passada em `src/components/Storefront.tsx:2073`.
- Reprovação por sorte do horário: `supabase/tests/database/premium_maintenance.test.sql:78,103,202` espera contagem exata de execuções, mas a rotina agendada em `20260922143000_schedule_rate_limit_retention.sql:4` soma mais uma se o teste cair em um minuto múltiplo de 5.
- `verify` e `test` obrigatórios, também para administradores (proteção da `main`, lida em 25/12).
- Ações fixadas por hash, menos uma: `.github/workflows/quality.yml:52` usa `actions/cache@v4`.
- Prévias das PRs canceladas desde 11/12 por uma regra configurada no painel da Vercel. Não há `vercel.json` no repositório, então a regra não é revisável nem versionada.
- Node 24 em `quality.yml:26` e 22.13.1 em `database.yml:24`.
- Merge exige PR, mas 0 aprovações, e não há conferência automática do site depois da publicação.

**Gaps para 10:** corrigir a data, esvaziar a fila de PRs, versionar a configuração da Vercel e testar o site após publicar.

**Ações:** CI-01, CI-04, CI-02, CI-03, PRO-01.

### 6. Integridade de dados · peso 3 · nota 6,0

**Justificativa:** a gravação do pedido é o melhor trecho do sistema. O catálogo, ao contrário, está sem conferência há 13 dias e tem dois donos para o mesmo dado.

**Evidências**
- Repetir o envio não duplica: chave única mais hash do conteúdo (`20260922110900:33-34`, `src/app/api/briefings/route.ts:190-231,443`).
- Só um processo entrega por vez, com comprovante de posse: `20260922152000_fence_delivery_leases.sql`, `route.ts:306-331`.
- Edição no console não sobrescreve mudança alheia: `src/lib/operations-console.ts:382-398`.
- **Conferência parada:** `scripts/lib/catalog-source.mjs:78-116` junta cerca de 15 condições em um único erro. Pela resposta de 24/12, quantidade e identificação estavam corretas, portanto falhou o conteúdo de um ou mais campos. Qual produto e campo: NÃO VERIFICADO (a rede desta sessão não alcança aquele banco e o conector disponível não executa SQL).
- **Dois donos:** o console grava materiais, dimensões, peso e embalagem (`operations-console.ts:356-416`) e a rotina regrava os mesmos campos a partir de `products.json` (`scripts/sync-site-catalog.mjs:150-153,305-311`). `docs/CONSOLE_DE_OPERACAO.md:193` apresenta a ficha como editável, sem avisar.
- A rotina atualiza produto por produto, sem transação (`sync-site-catalog.mjs:305-313`): uma queda no meio deixa parte atualizada.

**Gaps para 10:** erro com produto e campo, um dono por campo, atualização em bloco.

**Ações:** INT-01, INT-02, INT-03.

### 7. Documentação · peso 1 · nota 8,0

**Justificativa:** acima da média: arquitetura, contratos, ameaças, runbook de retorno, decisões e limites declarados com honestidade. O volume já dificulta achar o que vale hoje.

**Evidências**
- 110 arquivos em `docs/`; índice no `README.md:43`.
- Decisões com critério para reabrir: `docs/DECISOES_PRODUTO_OPERACAO_2026-09-23.md`; runbook de retorno em `docs/audit/2026-09-22-release-operations.md:42`.
- Documentos defasados: o mesmo arquivo afirma que a `main` não tem proteção (hoje tem); `docs/MODELO_DE_AMEACAS_PREVIA.md` é de 22/09 e não cobre o console, criado em novembro.
- Não há CHANGELOG, licença, `SECURITY.md`, modelo de PR nem especificação OpenAPI.

**Gaps para 10:** revisar os documentos defasados, publicar OpenAPI e histórico de versões.

**Ações:** DOC-01.

### 8. Infraestrutura · peso 1 · nota 6,5

**Justificativa:** adequada ao porte de prévia. Faltam o ambiente de homologação e a prova de recuperação antes de receber cliente.

**Evidências**
- Vercel com retorno por deploy imutável, documentado; o ensaio consta como `blocked` (`release-governance.json`, `rollback-rehearsal`).
- Homologação isolada também `blocked` (`isolated-staging`).
- Uma região, sem plano de contingência (`docs/audit/2026-09-22-release-operations.md`); aceitável para o porte.
- Firewall da Vercel sem regra própria (consulta de 25/12).
- Endereço público cai para `http://localhost:3100` quando não há domínio próprio (`src/app/layout.tsx:13`, `src/lib/publication.ts:15`): visto ao vivo na imagem de compartilhamento.
- Backup do banco: NÃO AUDITÁVEL (sem acesso ao projeto).

**Gaps para 10:** homologação com banco próprio, restauração ensaiada, configuração versionada.

**Ações:** BAN-01, CI-03, INF-01.

### 9. Logging · peso 1 · nota 4,0

**Justificativa:** existe um registro estruturado bem feito, em uma única rota. As que tratam pedido e operação falham em silêncio.

**Evidências**
- Bom: `src/app/api/catalog/route.ts:190-200` registra evento, duração e identificador, sem dado pessoal.
- É o único `console.*` de todo o `src`. `src/app/api/briefings/route.ts` tem 13 `catch` e nenhum registra a falha (por exemplo `:440`, `:490`, `:516`); o console também (`dados/route.ts:48`, `acoes/route.ts:32`).
- Nenhuma ação do console deixa registro de autor, horário e valor anterior.

**Gaps para 10:** um registrador único em todas as rotas e trilha de auditoria.

**Ações:** LOG-01, AUT-02.

### 10. Observabilidade · peso 1 · nota 3,5

**Justificativa:** o sistema sabe que falhou e mostra no console, mas não avisa. As duas panes deste relatório passaram despercebidas por 13 e 23 dias.

**Evidências**
- Bom: última execução da replicação e da limpeza no console (`src/lib/operations-console.ts:196-238`); limites de alerta definidos em `docs/OBSERVABILIDADE_E_ALERTAS.md`.
- O mesmo documento diz que os alertas ainda dependem de ferramenta. Nenhuma está ligada: sem Sentry ou similar nas dependências (`package.json`) e sem monitor deste site nas duas organizações Sentry consultadas.
- `.github/workflows/catalog-source-guard.yml:59-78` não tem etapa para avisar a falha.
- Não há rota de saúde.

**Gaps para 10:** aviso de rotina parada, monitor externo, captura de erro e rota de saúde.

**Ações:** OBS-01, OBS-02.

### 11. Lógica de negócio · peso 1 · nota 6,5

**Justificativa:** as regras do pedido são conferidas no servidor contra o catálogo vigente. A operação depois do pedido tem dois furos.

**Evidências**
- Quantidade mínima e produto publicado revalidados no servidor: `src/lib/briefing.ts:222-236`, `route.ts:389-429`.
- "Reenfileirar" só muda o estado para `pending` (`src/lib/operations-console.ts:508-529`). Quem entrega é o `POST` do navegador, com uma chave guardada só na memória da página (`Storefront.tsx:145,771-773`). Fechou a aba, o pedido fica parado para sempre.
- Tirar um produto do ar no console interrompe a rotina inteira, para os 8: `scripts/sync-site-catalog.mjs:200-203`.
- O servidor aceita data de recebimento no passado; só a tela recusa: `src/lib/briefing.ts:143-147` e `Storefront.tsx:2073`.
- O console mostra só os 200 contatos mais recentes, sem próxima página nem aviso: `operations-console.ts:307`.

**Gaps para 10:** entrega automática com nova tentativa, produto fora do ar tratado como decisão e não como erro.

**Ações:** NEG-01, NEG-02, VAL-01, OPE-01.

### 12. Manutenibilidade · peso 1 · nota 6,0

**Justificativa:** poucos arquivos e boas fronteiras, mas os maiores são grandes demais e estão no centro de quase toda mudança.

**Evidências**
- `Storefront.tsx` 2.402 linhas, `globals.css` 3.006, `OperationsConsole.tsx` 1.070, `scripts/audit-plan-scenarios.mjs` 1.468.
- 9 das 16 PRs abertas alteram `Storefront.tsx`: conflito garantido ao mesclar.
- 0 marcações `TODO` ou `FIXME`; 6 dependências de produção.

**Gaps para 10:** nenhum componente acima de 400 linhas e estilos divididos por área.

**Ações:** MAN-01.

### 13. Operacionalidade · peso 1 · nota 5,0

**Justificativa:** há um console em português, com mensagens claras. Três botões, porém, prometem mais do que fazem.

**Evidências**
- Bom: explica por que a entrega está desligada (`operations-console.ts:150-186`) e exige digitar o código do produto para publicar.
- Ficha editada volta ao valor anterior na próxima replicação bem-sucedida (INT-02); reenfileirar não entrega (NEG-01); tirar do ar para a rotina (NEG-02).
- Corrigir a replicação exige alguém técnico lendo o log do GitHub, e o log não diz o motivo.

**Gaps para 10:** cada ação da tela com efeito permanente e verificável, e os runbooks ensaiados.

**Ações:** INT-01, INT-02, NEG-01, NEG-02.

### 14. Performance · peso 1 · nota 7,5

**Justificativa:** orçamento de peso cobrado a cada PR, algo raro. A meta de carregamento ainda não é cumprida de forma estável.

**Evidências**
- Limites no CI: 200 KiB de JavaScript e 180 KiB de fontes (`scripts/check-performance-budget.mjs:8-9`). Medido em 30/11: 195 KB de imagens de catálogo e 112 KB de fontes, aprovado.
- Carregamento principal (LCP) em laboratório: mediana de 2,612 s para meta de 2,5 s (`docs/ORCAMENTO_DESEMPENHO.md:15`), medido em setembro. Não repetido nesta auditoria.
- Cache de 60 s na borda para o catálogo: `src/app/api/catalog/route.ts:182`.

**Gaps para 10:** LCP abaixo de 2,5 s com folga e medição com usuários reais.

**Ações:** PER-01.

### 15. Qualidade de código · peso 1 · nota 6,5

**Justificativa:** código legível, com comentários que explicam o porquê. Nenhuma ferramenta garante que continue assim.

**Evidências**
- Não há ESLint; o Prettier está instalado, mas não aparece nos scripts nem no CI (`package.json`).
- 0 `any`, 0 `console.log` esquecido, 1 supressão de regra.
- Regra divergente: o console aceita material de até 40 caracteres (`src/lib/console-validation.mjs:202`) e a origem aceita 60 (`scripts/lib/catalog-source.mjs:100`). O comentário em `console-validation.mjs` diz espelhar o banco.

**Gaps para 10:** lint e formatação obrigatórios, limites definidos em um só lugar.

**Ações:** QUA-01, VAL-01.

### 16. Segurança · peso 3 · nota 7,0

**Justificativa:** boa higiene de entrada, segredos e cabeçalhos, sem exposição encontrada. As lacunas estão no acesso ao console e na proteção de dados pessoais, que precisam fechar antes do lançamento.

**Evidências**
- Corpo limitado a 16 KiB, origem e tipo conferidos: `route.ts:21,83-117,339-345`.
- Destino do envio restrito a lista aprovada, sem IP nem redirecionamento: `src/lib/briefing-delivery-config.ts:41-71`; conteúdo assinado: `route.ts:470-483`.
- Limite de envios por visitante, com endereço guardado só como hash: `20260922142000_add_briefing_rate_limit.sql`.
- Cabeçalhos confirmados ao vivo: HSTS, CSP, `nosniff`, `DENY`, `noindex`.
- Histórico sem segredo; varredura e bloqueio de envio de segredo ligados no GitHub. Alertas de dependência vulnerável **desligados**.
- CSP permite script embutido: `next.config.ts:35`.
- Respostas do console com dados de contato sem `no-store`: `src/app/api/operacoes/dados/route.ts:37-41`; confirmado ao vivo só na resposta 401 (`public, max-age=0, must-revalidate`).
- Dados de contato sem prazo nem rotina de exclusão; o próprio papel de serviço não pode apagar (`20260922110900:50`). O responsável legal não está definido (`docs/GOVERNANCA_PRIVACIDADE_PRE_LANCAMENTO.md:11`).

**Gaps para 10:** contas individuais, retenção LGPD, credenciais sem uso removidas, CSP sem exceção.

**Ações:** AUT-01, LGPD-01, SEG-01, SEG-02, SEG-03, SEG-04.

### 17. Testes · peso 2 · nota 7,0

**Justificativa:** cobertura ampla e em camadas, incluindo acessibilidade, concorrência e três navegadores. Um teste preso ao calendário tira a confiança do conjunto.

**Evidências**
- 153 testes de lógica e 243 de navegador, mais 120 asserções de banco, aprovados na `main` em 30/11.
- Falhas de rede, resposta incompleta e troca de seleção no meio do envio têm teste (`tests/storefront.spec.ts:514-595`).
- Teste vencido: `tests/storefront.spec.ts:427-466`, falha nos três navegadores desde 02/12.
- Teste intermitente: `supabase/tests/database/premium_maintenance.test.sql` disputa a mesma linha com o agendador (dimensão 5).
- Sem medição de cobertura e sem teste contra um receptor real.

**Gaps para 10:** nenhum teste preso ao calendário ou ao relógio, cobertura medida, teste do contrato com o receptor.

**Ações:** CI-01, CI-04, TES-01.

### 18. Tipagem · peso 2 · nota 7,5

**Justificativa:** modo estrito e nenhum `any`. A exceção é a borda entre site e scripts, em JavaScript sem checagem.

**Evidências**
- `strict: true` em `tsconfig.json`; 0 `any` e cerca de 27 conversões de tipo em `src`.
- `allowJs` sem `checkJs`: `console-access.mjs` e `console-validation.mjs`, que cuidam de acesso e validação, não são verificados por dentro.
- Conversão dupla: `src/lib/operations-console.ts:435`; corpo do pedido convertido sem conferir: `acoes/route.ts:26`.
- Tipos do banco escritos à mão; nenhum passo gera ou compara com o esquema.

**Gaps para 10:** converter os `.mjs` de `src/lib` e gerar os tipos no CI.

**Ações:** TIP-01.

### 19. Validação · peso 2 · nota 8,0

**Justificativa:** o ponto mais forte. Entrada, saída do banco e resposta do receptor são conferidas campo a campo.

**Evidências**
- Entrada: `src/lib/briefing.ts:98-219`; catálogo vindo do banco: `src/lib/site-database.ts:94-145`; resposta do receptor: `route.ts:119-166`.
- As mesmas regras existem como restrição no banco (`20260922110900:32-43`).
- Efeito colateral: uma única linha fora do padrão derruba a vitrine inteira (`site-database.ts:239-240`).
- Data passada aceita no servidor e limite de material divergente (dimensões 11 e 15).

**Gaps para 10:** regra única entre tela, servidor e banco, e isolamento da linha inválida.

**Ações:** VAL-01, VAL-02.

### 20. Operações e processos · peso 1 · nota 4,5

**Justificativa:** as regras estão escritas; a execução parou. Nenhum merge desde 30/11, PRs acumuladas e nenhum responsável definido para o que quebra.

**Evidências**
- 16 PRs abertas, a mais antiga de 28/11; 3 são resgates de trabalho perdido, de 23/12.
- `named-commercial-owner` e os outros 12 requisitos de lançamento em `blocked`.
- Do plano de 200 etapas, 116 comprovadas, 41 parciais e 43 não entregues.
- O Promo Brindes V1 atende ao mesmo público com catálogo maior. Não encontrei decisão sobre manter, juntar ou encerrar o Premium.

**Gaps para 10:** decisão sobre o futuro do sistema, responsável nomeado e fila de PRs zerada.

**Ações:** PRO-01, PRO-02.

---

## 3. Scorecard

```text
┌──────────────────────────┬──────┬──────┬──────────────────────────────────────────────┐
│ DIMENSÃO                 │ PESO │ NOTA │ GAP PRINCIPAL PARA 10/10                     │
├──────────────────────────┼──────┼──────┼──────────────────────────────────────────────┤
│  1 Arquitetura           │  x2  │  7,0 │ Entrega depende do navegador do cliente      │
│  2 Autenticação          │  x3  │  5,0 │ Uma senha para todos, sem segundo fator      │
│  3 Autorização           │  x3  │  7,5 │ Console sem papéis; credenciais sem uso      │
│  4 Banco de dados        │  x2  │  7,5 │ Restauração nunca comprovada                 │
│  5 CI/CD                 │  x1  │  4,5 │ Teste vencido trava tudo desde 02/12         │
│  6 Integridade de dados  │  x3  │  6,0 │ Catálogo sem conferência desde 12/12         │
│  7 Documentação          │  x1  │  8,0 │ Documentos defasados; sem OpenAPI            │
│  8 Infraestrutura        │  x1  │  6,5 │ Sem homologação                              │
│  9 Logging               │  x1  │  4,0 │ Pedido e console falham em silêncio          │
│ 10 Observabilidade       │  x1  │  3,5 │ Nenhum alerta sai do sistema                 │
│ 11 Lógica de negócio     │  x1  │  6,5 │ Reenfileirar não reenvia                     │
│ 12 Manutenibilidade      │  x1  │  6,0 │ Componente único de 2.402 linhas             │
│ 13 Operacionalidade      │  x1  │  5,0 │ Ações do console sem efeito duradouro        │
│ 14 Performance           │  x1  │  7,5 │ LCP de 2,6 s para meta de 2,5 s              │
│ 15 Qualidade de código   │  x1  │  6,5 │ Sem lint                                     │
│ 16 Segurança             │  x3  │  7,0 │ Dados pessoais sem prazo de exclusão         │
│ 17 Testes                │  x2  │  7,0 │ Data fixa; cobertura não medida              │
│ 18 Tipagem               │  x2  │  7,5 │ Arquivos .mjs sem checagem                   │
│ 19 Validação             │  x2  │  8,0 │ Uma linha inválida derruba a vitrine         │
│ 20 Operações (processos) │  x1  │  4,5 │ Sem responsável e sem decisão de futuro      │
├──────────────────────────┼──────┼──────┼──────────────────────────────────────────────┤
│ NOTA PONDERADA           │  33  │  6,5 │ 213,0 pontos ÷ 33 = 6,45                     │
└──────────────────────────┴──────┴──────┴──────────────────────────────────────────────┘
```

---

## 4. Top 10 ações por retorno

| # | Ação | Por que primeiro | Esforço |
| --- | --- | --- | --- |
| 1 | CI-01 e CI-04 Corrigir os dois testes presos ao calendário e ao relógio | Sem isso nenhuma outra correção entra no ar | 2 h |
| 2 | INT-01 Fazer a rotina dizer qual produto e campo falhou, e corrigir | Volta a conferir o catálogo | 2 h |
| 3 | OBS-01 Avisar quando uma rotina falhar | As duas panes ficaram semanas sem ninguém saber | 2 h |
| 4 | SEG-01 Remover as 14 credenciais sem uso da Vercel | Menos chaves poderosas espalhadas | 1 h |
| 5 | PRO-01 Decidir as 16 PRs paradas | Trabalho pronto ou descartável ocupando a fila | 1 dia |
| 6 | INT-02 Um dono para cada campo da ficha | Evita perder edição feita no console | 3 h |
| 7 | NEG-02 Produto fora do ar não para a rotina | Hoje, tirar 1 do ar congela os 8 | 2 h |
| 8 | AUT-03 Limitar tentativas de login do console | Barato e fecha o risco mais simples | 4 h |
| 9 | NEG-01 Entrega automática com nova tentativa | Obrigatório antes de receber pedido real | 2 a 3 dias |
| 10 | LGPD-01 Prazo e rotina de exclusão de contatos | Obrigatório antes de coletar dados | 1 dia, mais a decisão |

---

## 5. Plano de ação e roadmap

### 🔴 Onda 1: Quick wins (1 a 3 dias)

#### [🔴] [CI/CD e Testes] CI-01: Trocar a data vencida do teste

- **Impacto:** libera merges e publicações, parados desde 02/12.
- **Esforço:** menos de 1 h. **Tipo:** correção de teste.
- **Arquivos afetados:** `tests/storefront.spec.ts:427-466`.
- **Descrição técnica:** calcular as datas em relação a hoje.

```ts
const emDias = (dias: number) =>
  new Date(Date.now() + dias * 86_400_000).toISOString().slice(0, 10);

const recebimento = emDias(30);
const eventoAntes = emDias(29);
const eventoDepois = emDias(40);
// usar nos três .fill() e em:
expect(body).toContain(`Data do evento: ${eventoDepois}`);
```

- **Critério de aceite:** `verify` aprovado na `main`; busca por data fixa futura em `tests/` sem resultado.

#### [🔴] [CI/CD e Testes] CI-04: Isolar o teste de manutenção do agendador

- **Impacto:** acaba a reprovação por sorte do horário. **Esforço:** 1 h. **Tipo:** correção de teste.
- **Arquivos afetados:** `supabase/tests/database/premium_maintenance.test.sql:51`.
- **Descrição técnica:** o teste roda em uma transação desfeita no final; basta começar a contagem do zero dentro dela, antes da primeira limpeza.

```sql
delete from public.premium_maintenance_state
where job_name = 'prune_premium_briefing_rate_limits';
```

- **Critério de aceite:** check `test` aprovado com uma execução do agendador forçada antes dos testes.

#### [🔴] [Integridade] INT-01: Rotina do catálogo diz o que falhou

- **Impacto:** restabelece a conferência diária parada desde 12/12.
- **Esforço:** 2 h, mais a correção do dado. **Tipo:** correção.
- **Arquivos afetados:** `scripts/lib/catalog-source.mjs:78-116`, `scripts/tests/catalog-boundary.test.mjs`.
- **Descrição técnica:** trocar a condição única por uma lista de violações, sem imprimir o valor.

```js
function violacoes(row) {
  const out = [];
  if (typeof row.sku !== "string" || !row.sku.trim() || row.sku.length > 64) out.push("sku");
  if (!Number.isInteger(row.min_quantity) || row.min_quantity < 1 || row.min_quantity > 10000)
    out.push("min_quantity");
  if (row.weight_g !== null && (!Number.isInteger(row.weight_g) || row.weight_g < 1 || row.weight_g > 100000))
    out.push("weight_g");
  // ...demais campos, com as mesmas regras de hoje
  return out;
}
const problemas = rows.flatMap((r) => violacoes(r).map((campo) => `${r.id}:${campo}`));
if (problemas.length)
  throw new Error(`Source contract violated: ${problemas.join(", ")}`);
```

  Com o campo conhecido, corrigir o dado no Promo Gifts ou ajustar o contrato, conforme o caso.
- **Critério de aceite:** execução agendada aprovada e o console mostrando sucesso do dia; teste com campo inválido confirma a mensagem.

#### [🔴] [Observabilidade] OBS-01: Avisar quando a rotina falhar

- **Impacto:** pane percebida no mesmo dia.
- **Esforço:** 2 h. **Tipo:** configuração de CI.
- **Arquivos afetados:** `.github/workflows/catalog-source-guard.yml`.
- **Descrição técnica:** abrir uma issue única e comentar nela nas falhas seguintes. O canal (e-mail, Slack, Bitrix24) é escolha do dono.

```yaml
permissions:
  contents: read
  issues: write
# último passo do job
      - name: Avisar falha
        if: failure()
        env:
          GH_TOKEN: ${{ github.token }}
          RUN_URL: ${{ github.server_url }}/${{ github.repository }}/actions/runs/${{ github.run_id }}
        run: |
          n=$(gh issue list -R "$GITHUB_REPOSITORY" --search 'in:title "Replicação do catálogo parada"' --json number -q '.[0].number')
          if [ -n "$n" ]; then gh issue comment "$n" -R "$GITHUB_REPOSITORY" -b "Falhou de novo: $RUN_URL"
          else gh issue create -R "$GITHUB_REPOSITORY" -t "Replicação do catálogo parada" -b "$RUN_URL"; fi
```

- **Critério de aceite:** falha provocada gera um aviso recebido por uma pessoa nomeada.

#### [🔴] [Segurança] SEG-01: Remover as credenciais sem uso

- **Impacto:** menos chaves de poder total no ambiente. **Esforço:** 1 h. **Tipo:** configuração.
- **Arquivos afetados:** nenhum; variáveis de produção na Vercel.
- **Descrição técnica:** confirmar para qual projeto a integração aponta, desconectá-la e publicar de novo. Do Supabase, o código lê só `SUPABASE_URL`, `SUPABASE_PROJECT_REF`, `SUPABASE_PUBLISHABLE_KEY` e `SUPABASE_SECRET_KEY`.
- **Critério de aceite:** lista de variáveis igual à usada no código; `/api/catalog` respondendo 200.

#### [🔴] [Integridade e Operação] INT-02: Um dono para cada campo da ficha

- **Impacto:** edição do console deixa de sumir. **Esforço:** 3 h. **Tipo:** correção.
- **Arquivos afetados:** `scripts/sync-site-catalog.mjs:305-311`, `src/lib/operations-console.ts:356-416`, `src/components/OperationsConsole.tsx`, `docs/CONSOLE_DE_OPERACAO.md:193`.
- **Descrição técnica:** materiais, dimensões e peso vêm do Promo Gifts e ficam só para leitura no console. Embalagem não existe na origem: fica do console, e a rotina deixa de enviá-la.

```js
delete fields.id;
delete fields.published;
delete fields.packaging; // editado no console; a origem não tem esse campo
```

- **Critério de aceite:** embalagem editada continua igual após uma replicação; os outros três não aparecem como editáveis.

#### [🔴] [Lógica de negócio] NEG-02: Produto fora do ar não para a rotina

- **Impacto:** tirar 1 produto do ar não congela os outros 7. **Esforço:** 2 h. **Tipo:** correção.
- **Arquivos afetados:** `scripts/sync-site-catalog.mjs:200-203`.
- **Descrição técnica:** a rotina já não envia `published` para item existente (`:303-309`), então a decisão manual está preservada sem o bloqueio.

```js
const foraDoAr = existing.filter((i) => payloadIds.has(i.id) && i.published === false);
if (foraDoAr.length)
  console.warn(`${foraDoAr.length} item(ns) fora do ar por decisão do console; situação mantida.`);
```

- **Critério de aceite:** teste com 1 item fora do ar termina com sucesso e ele continua fora.

#### [🔴] [Autenticação] AUT-03: Limitar tentativas de login do console

- **Impacto:** impede tentativa em massa quando a proteção da Vercel sair. **Esforço:** 4 h. **Tipo:** segurança.
- **Arquivos afetados:** `src/app/api/operacoes/sessao/route.ts:18-31`.
- **Descrição técnica:** reutilizar `allow_premium_briefing_attempt` com um hash em espaço separado (5 tentativas em 10 minutos) e registrar a recusa.

```ts
const identity = createHmac("sha256", config.token)
  .update(`console-login:${address}`)
  .digest("hex");
if (!(await allowAttempt(identity)))
  return NextResponse.json({ erro: "MUITAS_TENTATIVAS" }, { status: 429 });
```

- **Critério de aceite:** a sexta tentativa recebe 429; teste automatizado cobre o caso.

#### [🔴] [Segurança] SEG-02: Fechar as pontas de configuração

- **Impacto:** pequeno e imediato. **Esforço:** 1 h. **Tipo:** configuração.
- **Arquivos afetados:** `next.config.ts`, `.github/dependabot.yml` (novo), `.github/workflows/quality.yml:52`.
- **Descrição técnica:** ligar os alertas de vulnerabilidade no GitHub, fixar `actions/cache` por hash e impedir cache no console.

```ts
{
  source: "/api/operacoes/:path*",
  headers: [{ key: "Cache-Control", value: "private, no-store" }],
},
```

- **Critério de aceite:** `/api/operacoes/dados` responde `private, no-store`; alertas do Dependabot ativos.

#### [🔴] [Operações] PRO-01: Decidir as 16 PRs paradas

- **Impacto:** fila limpa. **Esforço:** 1 dia. **Tipo:** processo.
- **Arquivos afetados:** nenhum; PRs 20 a 32 e 34 a 36.
- **Descrição técnica:** depois de CI-01, atualizar e mesclar uma a uma as que passarem; comparar as três de resgate (34, 35 e 36) com as PRs 25, 23 e 22, que tratam dos mesmos arquivos, e fechar as repetidas com o motivo.
- **Critério de aceite:** nenhuma PR aberta há mais de 7 dias sem responsável.

### 🟠 Onda 2: Sprint 1 (1 a 2 semanas)

#### [🟠] [Arquitetura e Negócio] NEG-01: Entrega automática com nova tentativa

- **Impacto:** nenhum pedido depende do navegador aberto. **Esforço:** 2 a 3 dias. **Tipo:** funcionalidade. Bloqueia o lançamento.
- **Arquivos afetados:** `src/app/api/briefings/route.ts:451-524` (extrair para `src/lib/briefing-delivery.ts`), nova rota interna, agenda na Vercel ou no `pg_cron`, uma migration.
- **Descrição técnica:** uma rotina a cada 5 minutos busca itens pendentes, com falha ou com reserva vencida, e usa a mesma reserva com comprovante já existente.

```sql
create function public.list_premium_briefings_to_deliver(p_limit integer default 20)
returns table (idempotency_key text)
language sql stable security definer set search_path = '' as $$
  select b.idempotency_key
  from public.premium_briefings b
  where b.delivery_attempts < 8
    and (b.delivery_status in ('pending', 'failed')
      or (b.delivery_status = 'delivering' and b.delivery_lease_expires_at < now()))
  order by b.created_at
  limit least(greatest(p_limit, 1), 50);
$$;
revoke all on function public.list_premium_briefings_to_deliver(integer) from public, anon, authenticated;
grant execute on function public.list_premium_briefings_to_deliver(integer) to service_role;
```

- **Critério de aceite:** receptor fora do ar, aba fechada, receptor de volta: o pedido chega uma única vez, sem ação humana.

#### [🟠] [Autenticação e Autorização] AUT-01: Contas individuais no console

- **Impacto:** saber quem entrou e poder cortar uma pessoa. **Esforço:** 3 a 5 dias. **Tipo:** segurança.
- **Arquivos afetados:** `src/lib/console-access.mjs`, `src/app/api/operacoes/*`, `src/components/OperationsConsole.tsx`, uma migration.
- **Descrição técnica:** Supabase Auth no próprio banco do Premium, cadastro público desligado, segundo fator obrigatório e papéis por pessoa.

```sql
create table public.premium_console_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  role text not null check (role in ('leitura', 'catalogo', 'contatos', 'dono')),
  active boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.premium_console_users enable row level security;
revoke all on public.premium_console_users from public, anon, authenticated;
grant select on public.premium_console_users to service_role;
```

  O servidor confere usuário ativo, papel e sessão `aal2` antes de cada ação.
- **Critério de aceite:** pessoa desativada perde acesso na hora; papel `catalogo` recebe 403 ao pedir contatos.

#### [🟠] [Logging] AUT-02: Registrar quem fez o quê

- **Impacto:** toda mudança pode ser explicada. **Esforço:** 1 dia. **Tipo:** segurança.
- **Arquivos afetados:** `src/lib/operations-console.ts:644-664`, uma migration.
- **Descrição técnica:** tabela só de inclusão, gravada em cada ação, sem dado de contato.

```sql
create table public.premium_console_audit (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  actor text not null,
  action text not null,
  target_id text,
  before jsonb,
  after jsonb
);
alter table public.premium_console_audit enable row level security;
revoke all on public.premium_console_audit from public, anon, authenticated, service_role;
grant select, insert on public.premium_console_audit to service_role;
```

- **Critério de aceite:** cada uma das 6 ações gera uma linha; tentativa de alterar ou apagar é recusada.

#### [🟠] [Segurança] LGPD-01: Prazo e exclusão de dados de contato

- **Impacto:** requisito legal para começar a coletar. **Esforço:** 1 dia, mais a decisão do prazo. **Tipo:** conformidade.
- **Arquivos afetados:** uma migration, `src/app/privacidade/page.tsx:51-52`.
- **Descrição técnica:** o prazo de 180 dias abaixo é exemplo; o valor é decisão do dono.

```sql
create function public.purge_premium_briefings(p_days integer default 180)
returns integer language plpgsql security definer set search_path = '' as $$
declare n integer;
begin
  if p_days < 30 then raise exception 'retention too short'; end if;
  delete from public.premium_briefings
   where status = 'closed' and created_at < now() - make_interval(days => p_days);
  get diagnostics n = row_count;
  return n;
end $$;
revoke all on function public.purge_premium_briefings(integer) from public, anon, authenticated;
grant execute on function public.purge_premium_briefings(integer) to service_role;
```

  Incluir função equivalente para apagar uma pessoa a pedido, pelo protocolo.
- **Critério de aceite:** rotina mensal registrada em `premium_maintenance_state`; página de privacidade com responsável, canal e prazo.

#### [🟠] [Logging] LOG-01: Registrar falhas de pedido e console

- **Impacto:** diagnóstico em minutos. **Esforço:** 4 h. **Tipo:** melhoria.
- **Arquivos afetados:** `src/lib/log.ts` (novo), `src/app/api/briefings/route.ts`, `src/app/api/operacoes/*`.
- **Descrição técnica:** extrair o formato de `catalog/route.ts:191-200` e usar em cada `catch`, só com evento, código e identificador.

```ts
export function logFailure(event: string, fields: { requestId: string; status: number; code?: string }) {
  console.error(JSON.stringify({ level: "error", event, ...fields }));
}
```

- **Critério de aceite:** todo 5xx gera um registro com o identificador devolvido ao cliente; teste confirma ausência de nome, e-mail e telefone.

#### [🟠] [Observabilidade] OBS-02: Rota de saúde e monitor externo

- **Impacto:** saber da queda antes do cliente. **Esforço:** 4 h. **Tipo:** configuração.
- **Arquivos afetados:** `src/app/api/health/route.ts` (novo).
- **Descrição técnica:** conferir banco e idade da última replicação e devolver 503 se passar de 36 horas. Monitor a cada 5 minutos. Se incluir Sentry, avaliar custo.
- **Critério de aceite:** com a rotina parada, o monitor alerta em menos de 10 minutos após as 36 horas.

#### [🟠] [Validação] VAL-01: Uma regra só entre tela, servidor e banco

- **Impacto:** fecha brechas pequenas. **Esforço:** 3 h. **Tipo:** correção.
- **Arquivos afetados:** `src/lib/briefing.ts:143`, `src/lib/console-validation.mjs:202`, `scripts/lib/catalog-source.mjs:100`.
- **Descrição técnica:** recusar data passada no servidor e usar 60 caracteres nos dois lados.

```ts
const hoje = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(new Date());
if (date && date < hoje)
  return { ok: false, message: "Escolha uma data de recebimento futura." };
```

- **Critério de aceite:** data de ontem recebe 422; material de 50 caracteres aceito nos dois caminhos.

#### [🟠] [Banco] BAN-01: Provar que dá para recuperar

- **Impacto:** segurança de voltar após um erro. **Esforço:** 1 dia. **Tipo:** operação. Pode ter custo de plano.
- **Arquivos afetados:** `docs/SUPABASE_SITE_DATABASE.md`.
- **Descrição técnica:** confirmar o backup no painel, restaurar em um projeto temporário e anotar tempo e perda.
- **Critério de aceite:** ensaio registrado com data, duração e contagem das 5 tabelas.

### 🟡 Onda 3: Sprint 2 (2 a 4 semanas)

#### [🟡] [Manutenibilidade] MAN-01: Dividir a tela principal

- **Impacto:** menos conflito entre PRs. **Esforço:** 3 a 5 dias. **Tipo:** reorganização, sem mudança visual.
- **Arquivos afetados:** `src/components/Storefront.tsx`, `src/app/globals.css`.
- **Descrição técnica:** extrair cabeçalho, busca, seleção e briefing, e levar os estados do briefing para `useBriefing()`. Fazer só depois de PRO-01.
- **Critério de aceite:** nenhum componente acima de 400 linhas; os 243 testes de navegador passam sem alteração.

#### [🟡] [Arquitetura] ARQ-01: Regra de publicação fora de `scripts/`

- **Impacto:** site e linha de comando usam o mesmo código tipado. **Esforço:** 4 h. **Tipo:** reorganização.
- **Arquivos afetados:** `scripts/manage-site-publication.mjs`, `src/lib/operations-console.ts:16,434-435`.
- **Descrição técnica:** mover a função para `src/lib/publication-manager.ts` e deixar o script só como chamador.
- **Critério de aceite:** nenhum import de `scripts/` em `src/`; `as unknown as` removido.

#### [🟡] [Tipagem] TIP-01: Tipos do banco gerados e `.mjs` checados

- **Impacto:** erro de coluna aparece antes de publicar. **Esforço:** 1 a 2 dias. **Tipo:** melhoria.
- **Arquivos afetados:** `tsconfig.json`, `src/lib/*.mjs`, `.github/workflows/database.yml`.

```yaml
      - name: Conferir tipos do banco
        run: |
          supabase gen types typescript --local --schema public > /tmp/db.ts
          diff -u src/lib/database.types.ts /tmp/db.ts
```

- **Critério de aceite:** mudar uma coluna sem atualizar os tipos reprova o CI.

#### [🟡] [Qualidade] QUA-01: Lint e formatação no CI

- **Impacto:** padrão garantido. **Esforço:** 1 dia. **Tipo:** configuração (inclui dependência de desenvolvimento nova).
- **Arquivos afetados:** `eslint.config.mjs` (novo), `package.json`, `quality.yml`.
- **Descrição técnica:** regras do Next, `no-floating-promises`, `no-empty` para `catch` vazio e `prettier --check`.
- **Critério de aceite:** 0 erros na `main` e etapa obrigatória no CI.

#### [🟡] [Testes] TES-01: Cobertura e contrato do receptor

- **Impacto:** saber o que não está coberto. **Esforço:** 2 dias. **Tipo:** teste.
- **Arquivos afetados:** `package.json`, `scripts/tests/`.
- **Descrição técnica:** `node --test --experimental-test-coverage` com mínimo inicial igual ao medido, e um receptor simulado que confere assinatura, repetição e recusa.
- **Critério de aceite:** número publicado no CI; receptor simulado rejeita assinatura inválida.

#### [🟡] [Validação] VAL-02: Uma linha inválida não derruba a vitrine

- **Impacto:** 1 produto com erro some, os outros 7 ficam. **Esforço:** 4 h. **Tipo:** resiliência.
- **Arquivos afetados:** `src/lib/site-database.ts:239-257`.
- **Descrição técnica:** separar as linhas inválidas, registrar o identificador e o campo e só falhar se nenhuma for válida. Manter a falha total no `POST` do briefing, onde o dado precisa ser certo.
- **Critério de aceite:** teste com 1 linha inválida em 8 devolve 7 itens e 1 registro de erro.

#### [🟡] [CI/CD] CI-02 e CI-03: Conferir após publicar e versionar a Vercel

- **Impacto:** publicação com prova. **Esforço:** 1 dia. **Tipo:** configuração.
- **Arquivos afetados:** `vercel.json` (novo), workflow novo.
- **Descrição técnica:** trazer para o repositório a regra que cancela prévias, decidir se continua, e testar `/`, `/api/catalog` e `/api/briefings` no evento `deployment_status`. Usar a mesma versão de Node nos dois workflows.
- **Critério de aceite:** deploy com catálogo fora do ar aparece como falha no commit.

#### [🟡] [Banco] BAN-02: Telefone em coluna própria

- **Impacto:** buscar e apagar o dado certo. **Esforço:** 4 h. **Tipo:** migration.
- **Arquivos afetados:** `src/lib/briefing.ts:275`, `persist_premium_briefing`, console.

```sql
alter table public.premium_briefings
  add column contact_phone text
  check (contact_phone is null or contact_phone ~ '^[+0-9 ().-]{10,24}$');
```

- **Critério de aceite:** novo pedido grava na coluna e `message` não traz telefone.

#### [🟡] [Segurança] SEG-03 e SEG-04: CSP sem exceção e senha fora da linha de comando

- **Impacto:** reduz efeito de um script injetado e exposição local da senha. **Esforço:** 1 a 2 dias. **Tipo:** segurança.
- **Arquivos afetados:** `next.config.ts:35`, `scripts/push-site-migrations.mjs:18-27`.
- **Descrição técnica:** CSP com código por requisição, medindo o efeito no cache e no LCP; nas migrations, usar `supabase link` com `SUPABASE_DB_PASSWORD` no ambiente em vez de `--db-url` com senha.
- **Critério de aceite:** sem `'unsafe-inline'` em `script-src` e páginas funcionando nos três navegadores; senha ausente da lista de processos.

#### [🟡] [Infraestrutura] INF-01: Endereço público correto e homologação

- **Impacto:** link compartilhado com imagem e ensaio sem risco. **Esforço:** 1 a 2 dias. **Tipo:** configuração. Homologação pode ter custo.
- **Arquivos afetados:** `src/app/layout.tsx:13`.

```ts
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const metadataBase = new URL(
  publicSiteOrigin() || (host ? `https://${host}` : "http://localhost:3100"),
);
```

- **Critério de aceite:** nenhuma página em produção contém `localhost`; homologação usa banco próprio.

### 🟢 Backlog

| Código | Dimensão | Ação | Esforço | Critério de aceite |
| --- | --- | --- | --- | --- |
| PER-01 | Performance | Reduzir o LCP e repetir a medição (`docs/ORCAMENTO_DESEMPENHO.md`) | 1 a 2 dias | Mediana de 5 rodadas abaixo de 2,3 s |
| OPE-01 | Negócio | Paginação e filtro nos contatos do console (`operations-console.ts:307`) | 4 h | Contato número 201 encontrado |
| INT-03 | Integridade | Replicar em uma única função no banco (`sync-site-catalog.mjs:305-313`) | 1 dia | Falha no item 5 mantém os 8 como estavam |
| DOC-01 | Documentação | Atualizar modelo de ameaças e auditoria de release; criar OpenAPI, CHANGELOG e `SECURITY.md` | 2 dias | Nenhum documento contradiz a produção |
| PRO-02 | Processos | Registrar a decisão sobre Premium e Promo Brindes V1 | Decisão | Documento com escolha, motivo e data |

---

## 6. Decisões que só o dono pode tomar

1. **Futuro do sistema:** manter o Premium, juntar ao Promo Brindes V1 ou encerrar. Vem antes de investir nas ondas 2 e 3.
2. **Quem recebe os pedidos** e por qual canal, e quem é avisado quando algo para.
3. **Dados pessoais:** empresa responsável, canal de atendimento e por quanto tempo guardar.
4. **Quem entra no console** e com qual papel.
5. **Gastos possíveis:** backup com restauração, homologação e monitoramento.
6. **Repositório público ou privado.** Não encontrei segredo, mas ele descreve a operação interna.

---

## 7. Nota final: 6,5 de 10

O Promo Brindes Premium V1 tem fundação acima do que uma prévia costuma ter: validação rigorosa, banco fechado por padrão, envio que não duplica e testes em três navegadores. A maturidade operacional é bem menor. As duas panes ativas, o teste vencido e a rotina parada, são simples de corrigir e ficaram semanas sem ninguém notar, o que mostra que falta aviso e responsável mais do que código. A onda 1 cabe em cerca de três dias e, pela minha estimativa, leva a nota para perto de 7,2. Entrega automática, contas individuais no console e prazo para apagar dados são condição para o lançamento comercial, não melhoria opcional. Antes de investir nelas, vale decidir se este sistema segue separado do Promo Brindes V1.
