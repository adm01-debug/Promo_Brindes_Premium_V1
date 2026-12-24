import assert from "node:assert/strict";
import test from "node:test";
import {
  CURATOR_STEPS,
  answeredStepCount,
  buildGuidedQuery,
  isComplete,
  nextFilterToRelax,
  relaxationMessage,
} from "../../src/lib/guided-curation.mjs";

test("sem resposta, a curadoria nao restringe nada", () => {
  assert.deepEqual(buildGuidedQuery({}), {
    occasions: [],
    category: "Todos",
    quantity: null,
    personalizable: false,
  });
  assert.equal(answeredStepCount({}), 0);
});

test("pular etapas mantem o catalogo utilizavel", () => {
  const query = buildGuidedQuery({ tone: "cotidiano" });
  assert.equal(query.category, "Lifestyle");
  assert.deepEqual(query.occasions, []);
  assert.equal(query.quantity, null);
  assert.equal(answeredStepCount({ tone: "cotidiano" }), 1);
});

test("respostas combinam sem duplicar ocasiao", () => {
  const query = buildGuidedQuery({
    audience: "clientes",
    moment: "fim-de-ano",
  });
  assert.deepEqual(query.occasions, ["relacoes-que-permanecem"]);
});

test("resposta invalida e ignorada em vez de quebrar", () => {
  const query = buildGuidedQuery({ audience: "inexistente", tone: "executivo" });
  assert.equal(query.category, "Escrita");
  assert.deepEqual(query.occasions, []);
  assert.equal(answeredStepCount({ audience: "inexistente" }), 1);
});

test("todas as opcoes apontam para ocasioes ou categoria validas", () => {
  for (const step of CURATOR_STEPS) {
    assert.ok(step.options.length >= 2);
    for (const option of step.options) {
      assert.ok(option.label.length > 0);
      if (option.category)
        assert.ok(
          ["Kits & experiências", "Escrita", "Lifestyle", "Viagem"].includes(
            option.category,
          ),
        );
    }
  }
});

test("zero resultado sempre tem um filtro a afrouxar", () => {
  const empty = {};
  assert.equal(nextFilterToRelax(empty), null);
  assert.equal(relaxationMessage(empty, null), "");

  const full = {
    audience: "equipe",
    moment: "resultado",
    tone: "executivo",
    volume: "25",
    personalization: "sim",
  };
  const step = nextFilterToRelax(full);
  assert.ok(["audience", "moment", "tone", "volume", "personalization"].includes(step));
  assert.match(relaxationMessage(full, step), /Nenhuma peça atende/);
});

test("isComplete só é verdade com as cinco etapas respondidas", () => {
  assert.equal(isComplete({}), false);
  const all = Object.fromEntries(
    CURATOR_STEPS.map((step) => [step.id, step.options[0].value]),
  );
  assert.equal(isComplete(all), true);
});