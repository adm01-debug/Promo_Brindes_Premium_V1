import assert from "node:assert/strict";
import test from "node:test";

import {
  ITEM_ROLES,
  describeGroups,
  groupSelection,
  groupsSummary,
  normalizeRole,
  resolveRole,
} from "../../src/lib/decision-groups.mjs";

const kit = { id: "a", name: "Kit executivo", sku: "08255", quantity: 10, unitPrice: 120 };
const caneta = { id: "b", name: "Caneta", sku: "93586", quantity: 10, unitPrice: 30 };
const mochila = { id: "c", name: "Mochila", sku: "91234", quantity: 5, unitPrice: 200 };

test("alternativas não entram no total da opção principal", () => {
  const grouped = groupSelection([kit, caneta, mochila], {
    roles: { a: "principal", b: "alternativa", c: "alternativa" },
  });
  assert.equal(grouped.mainTotal, 1200);
  assert.equal(grouped.alternativesTotal, 1300);
  assert.equal(grouped.addonsTotal, 0);
  assert.equal(grouped.mainPieces, 10);
  assert.equal(grouped.alternativesPieces, 15);
  assert.equal(grouped.hasAlternatives, true);
});

test("somente adicionais entram junto da principal", () => {
  const grouped = groupSelection([kit, caneta], {
    roles: { a: "principal", b: "adicional" },
  });
  assert.equal(grouped.mainTotal, 1200);
  assert.equal(grouped.addonsTotal, 300);
  assert.equal(grouped.alternativesTotal, 0);
});

test("sem marcação, a primeira peça é principal e o resto alternativa", () => {
  assert.equal(resolveRole("a", {}, ["a", "b"]), "principal");
  assert.equal(resolveRole("b", {}, ["a", "b"]), "alternativa");
  const grouped = groupSelection([kit, caneta]);
  assert.equal(grouped.groups.principal.length, 1);
  assert.equal(grouped.groups.alternativa.length, 1);
});

test("papel desconhecido vira adicional, nunca some da contagem", () => {
  assert.equal(normalizeRole("promocao"), "adicional");
  assert.equal(normalizeRole(undefined), "adicional");
  const grouped = groupSelection([kit], { roles: { a: "xyz" } });
  assert.equal(grouped.groups.adicional.length, 1);
  assert.equal(grouped.groups.principal.length, 0);
});

test("preço ausente não vira NaN no total", () => {
  const grouped = groupSelection(
    [{ id: "a", name: "Sem preço", quantity: 3 }],
    { roles: { a: "principal" } },
  );
  assert.equal(grouped.mainTotal, 0);
  assert.equal(grouped.mainPieces, 3);
});

test("descrição preserva a relação entre principal e alternativa", () => {
  const grouped = groupSelection([kit, caneta], {
    roles: { a: "principal", b: "alternativa" },
  });
  const lines = describeGroups(grouped);
  assert.equal(lines[0], "Opção principal (1)");
  assert.match(lines[1], /Kit executivo \| SKU 08255 \| ID a \| 10 unidades/);
  assert.equal(lines[2], "Alternativa (1)");
  assert.match(lines[3], /R\$ 30,00\/un/);
});

test("resumo deixa explícito que alternativas não somam", () => {
  const grouped = groupSelection([kit, caneta], {
    roles: { a: "principal", b: "alternativa" },
  });
  const summary = groupsSummary(grouped);
  assert.match(summary, /1 opção principal/);
  assert.match(summary, /1 alternativa \(não somam\)/);
  assert.equal(groupsSummary({}), "");
});

test("seleção vazia ou inválida não lança", () => {
  for (const input of [null, undefined, [], "x", 42]) {
    const grouped = groupSelection(input);
    assert.equal(grouped.mainTotal, 0);
    assert.equal(grouped.hasAlternatives, false);
  }
  assert.deepEqual(describeGroups(null), []);
  assert.deepEqual(ITEM_ROLES, ["principal", "alternativa", "adicional"]);
});