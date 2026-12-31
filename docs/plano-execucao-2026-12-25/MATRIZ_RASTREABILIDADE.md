# Matriz de rastreabilidade — Promo Brindes Premium V1

Parte do [plano de 200 etapas](PLANO_200_ETAPAS.md). Cada um dos 226 itens do inventário tem um destino: etapa, decisão do dono ou exclusão com motivo. Órfãos: 0.

## Como ler os IDs

- **P-n:** critério n do plano antigo (`src/lib/plan.json`, revisão de 23/09/2026, espelhado em `docs/PLANO_200_ETAPAS.md`). Entraram os 90 critérios que não estão concluídos de fato: os parciais e pendentes da fonte e 6 marcados como concluídos que a conferência de 31/12 reabriu (P-42, P-115, P-143, P-154, P-183, P-199).
- **APV1-n:** linha do `docs/BACKLOG_APROVEITAMENTO_V1.csv` (28/11/2026). **V1-Gn:** lacuna de `docs/AUDITORIA_COMPARATIVA_PROMO_BRINDES_V1.md`.
- **SF-n:** linha do `docs/BACKLOG_SUPER_FILTRO.csv`.
- **OBS-…:** promessa ou afirmação achada nos demais documentos, no código ou na conferência de 31/12 (verificação automática, réplica diária, PRs abertas), numerada nesta leitura.

## Itens em aberto (203)

159 têm etapa; 44 só andam com decisão do dono e por isso não têm etapa.

- [P-8 a APV1-17](matriz/matriz-1.md) (105 itens)
- [APV1-18 a OBS-VALID-01](matriz/matriz-2.md) (98 itens)

## Excluídos (23 itens do inventário)

| ID | Item | Motivo | Evidência de 31/12 |
| --- | --- | --- | --- |
| APV1-06 | Biblioteca de coleções por contexto, com links, formato e coleção vazia tratados | resolvido | src/app/catalogos/page.tsx, src/app/catalogos/[slug]/page.tsx (6 coleções, canonical por slug na linha 35), src/lib/catalog-library.ts:38-123. |
| APV1-09 | Ficha técnica e condições: material, medidas, mínimo, embalagem e 'a confirmar' (…) | resolvido | supabase/migrations/20261125212000_premium_catalog_technical_sheet.sql:5-8; src/app/produtos/[slug]/page.tsx:102 e :161-176 ('A confirmar' para dado (…) |
| APV1-22 | Privilégios por capacidade no banco, com autorização negativa testada e corte (…) | resolvido | supabase/migrations/20260923071500_harden_default_privileges.sql (matriz por papel). |
| APV1-32 | Preservar a idempotência premium (consulta antes do catálogo, hash da intenção) | resolvido | src/app/api/briefings/route.ts:190-221 (hash só da intenção; consulta do pedido existente antes da leitura do catálogo). |
| SF-01 | Contrato e semântica única dos filtros (OR dentro, AND entre dimensões, limites (…) | resolvido | src/lib/catalog.ts:113-154 (limites e inválidos), :236-276 (OR em ocasiões, AND entre dimensões). |
| SF-02 | Fronteira dos bancos preservada (origem só GET, colunas em allowlist) | resolvido | scripts/lib/catalog-source.mjs:1-4 (9 colunas fixas), :61-67 e :153-159 (só method GET, redirect: error). |
| SF-04 | Categoria usa a consulta central, sem consulta duplicada | resolvido | src/components/Storefront.tsx:1000-1012 e src/components/CatalogFilters.tsx:130-151 chamam a mesma consulta; src/lib/catalog.ts:258-260. |
| SF-05 | Filtro 'aceita personalização' só com confirmação positiva | resolvido | src/lib/catalog.ts:265-267; src/app/api/catalog/route.ts:120-125 (só '1'); src/components/CatalogFilters.tsx:197-222 (texto 'Possibilidades e (…) |
| SF-06 | Filtro por quantidade desejada (minimum <= quantidade, 1 a 10.000, sem prometer (…) | resolvido | src/lib/catalog.ts:137-142 e :268; src/app/api/catalog/route.ts:8-13 e :126-131 (só inteiro positivo até 10000). |
| SF-07 | Resumo dos filtros com remoção individual acessível, visível também no celular | resolvido | src/components/Storefront.tsx:1053-1125 (botões nativos com aria-label 'Remover ...'). |
| SF-09 | URL e histórico para as novas facetas (recarregar, compartilhar, Voltar e (…) | resolvido | src/components/Storefront.tsx:245-306 (lê a URL e ouve popstate) e :380-403 (push para escolha, replace para normalização). |
| SF-10 | Painel móvel de filtros sem estado duplicado, com rodapé 'Ver N peças' | resolvido | src/components/CatalogFilters.tsx:26-56 (componente controlado; só rascunho de busca e quantidade) e :257-279 (rodapé). |
| SF-11 | Contagem completa de resultados antes da paginação, com estado parcial (…) | resolvido | src/lib/catalog.ts:353-362 (total antes do corte da página); src/lib/site-database.ts:218-265 (contagem exata; drift entre páginas recusado). |
| SF-12 | Contagens contextuais das opções (excluem a própria dimensão) | resolvido | src/lib/catalog.ts:278-317; teste tests/public-api.spec.ts:93-127 (facetas com categoria+ocasião+personalização+quantidade). |
| SF-13 | Falha persistente sem falsa compatibilidade (erro não vira vazio nem sucesso) | resolvido | src/components/Storefront.tsx:1156-1158 (grade some no erro), :1241-1282 (estado de erro com 'Tentar novamente'), :1059-1060 ('contagem (…) |
| SF-14 | Concorrência e carregamento reais (resposta antiga descartada, sem temporizador) | resolvido | src/components/Storefront.tsx:426-429 (contador de requisição + abort), :464 e :512-515; testes tests/storefront.spec.ts:204-240, :242-268 e :966-984. |
| SF-16 | Tolerância a erro de digitação com sugestão explícita | resolvido | src/lib/catalog.ts:209-232 e :331-344 (1 caractere, só após zero resultado, nunca para termo com dígito). |
| SF-17 | Curadorias rápidas compartilháveis (slugs existentes; link reproduz critérios) | resolvido | As 6 coleções de /catalogos são as curadorias prontas: src/lib/catalog-library.ts (slugs), src/components/ShareCatalog.tsx (…) |
| SF-19 | Custos e métricas internas fora do JSON público | resolvido | src/lib/site-database.ts:14-15 (allowlist de 16 colunas) e :94-156 (validação linha a linha); src/lib/catalog.ts:14-31. |
| V1-G09 | Não importar fallbacks de catálogo que escondem configuração e contagem erradas | resolvido | src/lib/site-database.ts:41-55 (host aprovado ou erro); scripts/audit-plan-scenarios.mjs (AUD-07, AUD-08, AUD-17, AUD-18, AUD-19). |
| OBS-ARQ-02 | Monitorar falhas 403/404 de mídia do catálogo | obsoleto | Não se aplica hoje: as imagens são arquivos locais do próprio deploy (docs/INVENTARIO_PRIVACIDADE_RUNTIME.md:10. |
| OBS-AUDINT-01 | Auditoria administrativa do banco operacional (Promo Gifts V4) | obsoleto | AGENTS.md:3-6 (este projeto só lê a view pública da origem); a auditoria do banco de origem pertence ao repositório Promo_Gifts_V4, não a este |
| OBS-AUDINT-03 | Não promover o SKU 18549A com capacidade inconsistente | resolvido | `rg -c '18549A' src/lib/products.json src/lib/catalog-library.ts` → 0: o item não está entre os 8 publicados nem nas coleções |

## Critérios do plano antigo que continuam concluídos (110)

Não viraram item: a fonte os marca como concluídos e as referências de evidência que ela cita existem na `main` de 31/12 (272 referências conferidas, nenhuma faltando). Não foram retestados um a um; a E199 refaz a amostra. Números: 1–7, 9–22, 28–29, 31–36, 38, 41, 47–48, 51, 53–56, 58, 61–76, 78–79, 81–84, 86–89, 91–92, 99, 111–114, 121–122, 125, 127–129, 131–132, 134, 137, 141–142, 148, 151–153, 158, 161–166, 168, 170–179, 181–182, 186, 190.

## Achados fora de escopo

_Vazio. Os executores anotam aqui: data, etapa, o que foi visto e onde._
