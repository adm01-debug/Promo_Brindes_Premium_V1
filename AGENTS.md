# Fronteira dos bancos de dados

- `doufsxqlfjyuvxuezpln` pertence ao Promo Gifts V4 e à gestão geral de produtos. Por instrução explícita do usuário, este projeto pode **somente ler** essa origem.
- Não executar INSERT, UPDATE, DELETE, UPSERT, migrations, mudanças de schema, policies, grants, funções, Storage ou RPCs de escrita na origem. Testes de escrita também são proibidos nesse banco.
- Ler os produtos pela view `v_products_public`, com colunas explícitas e chave publishable em `CATALOG_SOURCE_SUPABASE_*`. Não armazenar nem usar uma secret/service_role da origem neste site.
- `whwloseshzraipljisqo` é o banco dedicado à vitrine: as variáveis `SUPABASE_*`, migrations e persistência do site pertencem exclusivamente a ele. Nunca substituir essas variáveis pelas credenciais da origem.
- Manter os dois destinos fixos e distintos no código, incluindo importações e entrega de briefings. Nenhum webhook pode escrever diretamente no projeto operacional.
- Validar alterações dessa fronteira com `npm run test:catalog-boundary` e `node scripts/audit-plan-scenarios.mjs`. A verificação ao vivo `npm run check:catalog-source` é somente leitura; não usar o banco operacional para testes de mutação.

## Onde fica o código nesta máquina (regra do dono)

- Clone oficial: `~/projetos/Promo_Brindes_Premium_V1`. **Não trabalhe nele**: pode ser espelho da `main`, sobrescrito por rotina automática.
- Trabalho local: **worktree em `~/projetos/_worktrees/Promo_Brindes_Premium_V1/<nome-curto>`**:
  `git -C ~/projetos/Promo_Brindes_Premium_V1 worktree add ~/projetos/_worktrees/Promo_Brindes_Premium_V1/<nome> -b <branch> origin/main`
- **Proibido** criar clone ou worktree em `/tmp` (some no reboot), `~/` solto, `~/work`, `~/tmp`,
  `~/hermes-workspaces`, `C:\`, `C:\Temp`, `D:\` ou dentro de pastas de app (`.copilot`, `.codex`).
  Pasta fora do lugar se perde ou faz outro agente refazer o trabalho. No Claude Code um hook recusa
  esses comandos; um vigia diário resgata para o repo oficial o que ficar fora do lugar.
- Ao terminar: push da branch, PR e `git worktree remove <pasta>`. Não deixe commit só local.
- Sessão de nuvem (cada sessão com o próprio clone) não usa esta máquina: branch nova basta.
