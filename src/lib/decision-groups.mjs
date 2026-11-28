/**
 * Opção principal e alternativa (APV1-13).
 *
 * Uma seleção comercial costuma ter duas ou três peças concorrentes: a equipe
 * quer comparar, não comprar as três. Somar tudo como se fosse compra
 * cumulativa infla o investimento e faz o cliente recusar a proposta.
 *
 * Aqui cada peça recebe um papel explícito — `principal`, `alternativa` ou
 * `adicional` — e os totais são calculados por papel. Alternativas nunca
 * entram no total da opção principal.
 */

/** @typedef {{roles?: Record<string, string>, orderedIds?: string[]}} GroupOptions */

/** @type {readonly ["principal", "alternativa", "adicional"]} */
export const ITEM_ROLES = ["principal", "alternativa", "adicional"];

export const ROLE_LABELS = {
  principal: "Opção principal",
  alternativa: "Alternativa",
  adicional: "Item adicional",
};

export const ROLE_HINTS = {
  principal: "O que você pretende levar.",
  alternativa: "Concorre com a principal — não soma.",
  adicional: "Entra junto da principal.",
};

const isRecord = (value) =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/** Normaliza o papel de uma peça; qualquer valor inesperado vira `adicional`. */
export function normalizeRole(role) {
  return ITEM_ROLES.includes(role) ? role : "adicional";
}

/**
 * Papel efetivo da peça na seleção. Sem marcação explícita, a primeira peça
 * (na ordem informada) é a principal e as demais são alternativas — o cenário
 * mais comum de quem monta uma comparação.
 */
export function resolveRole(id, roles, orderedIds) {
  const explicit = isRecord(roles) ? roles[id] : undefined;
  if (explicit) return normalizeRole(explicit);
  const index = orderedIds.indexOf(id);
  return index <= 0 ? "principal" : "alternativa";
}

/**
 * Agrupa a seleção por papel e calcula os totais separadamente.
 * Nunca soma alternativas ao total da opção principal.
 * @param {Array<Record<string, any>>} items
 * @param {GroupOptions} [options]
 */
export function groupSelection(items, { roles = {}, orderedIds = [] } = {}) {
  const list = Array.isArray(items) ? items.filter(Boolean) : [];
  const order =
    Array.isArray(orderedIds) && orderedIds.length
      ? orderedIds
      : list.map((item) => item.id);
  const groups = { principal: [], alternativa: [], adicional: [] };
  for (const item of list) {
    const role = resolveRole(item.id, roles, order);
    groups[role].push({ ...item, role });
  }
  const totalOf = (group) =>
    group.reduce(
      (sum, item) => sum + (Number(item.quantity) || 0) * (Number(item.unitPrice) || 0),
      0,
    );
  const piecesOf = (group) =>
    group.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
  return {
    groups,
    mainTotal: totalOf(groups.principal),
    alternativesTotal: totalOf(groups.alternativa),
    addonsTotal: totalOf(groups.adicional),
    mainPieces: piecesOf(groups.principal),
    alternativesPieces: piecesOf(groups.alternativa),
    addonsPieces: piecesOf(groups.adicional),
    hasAlternatives: groups.alternativa.length > 0,
  };
}

/**
 * Linhas prontas para o briefing/exportação, preservando a relação entre
 * principal e alternativas em vez de uma lista plana.
 */
export function describeGroups(grouped) {
  if (!isRecord(grouped) || !isRecord(grouped.groups)) return [];
  const lines = [];
  let position = 0;
  for (const role of ITEM_ROLES) {
    const group = grouped.groups[role] ?? [];
    if (!group.length) continue;
    lines.push(`${ROLE_LABELS[role]} (${group.length})`);
    for (const item of group) {
      position += 1;
      const quantity = Number(item.quantity) || 0;
      const price = Number(item.unitPrice);
      const priceText = Number.isFinite(price) && price > 0
        ? ` | R$ ${price.toFixed(2).replace(".", ",")}/un`
        : "";
      lines.push(
        `  ${position}. ${item.name ?? "Peça"} | SKU ${item.sku ?? "N/D"} | ID ${item.id ?? "N/D"} | ${quantity} unidades${priceText}`,
      );
    }
  }
  return lines;
}

/** Resumo curto que evita o erro de contar alternativas como compra. */
export function groupsSummary(grouped) {
  if (!isRecord(grouped) || !isRecord(grouped.groups)) return "";
  const main = grouped.groups.principal?.length ?? 0;
  const alternative = grouped.groups.alternativa?.length ?? 0;
  const addon = grouped.groups.adicional?.length ?? 0;
  if (!main && !alternative && !addon) return "";
  const parts = [`${main} ${main === 1 ? "opção principal" : "opções principais"}`];
  if (alternative)
    parts.push(
      `${alternative} ${alternative === 1 ? "alternativa" : "alternativas"} (não somam)`,
    );
  if (addon) parts.push(`${addon} ${addon === 1 ? "item adicional" : "itens adicionais"}`);
  return `${parts.join(" · ")}.`;
}