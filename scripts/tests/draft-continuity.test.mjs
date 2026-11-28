import assert from "node:assert/strict";
import test from "node:test";

import {
  DRAFT_TTL_MS,
  draftRestoredMessage,
  readDraft,
  selectPersistableDraft,
  serializeDraft,
} from "../../src/lib/draft-continuity.mjs";

const fullDraft = {
  name: "Ana Souza",
  company: "Acme",
  email: "ana@acme.com",
  phone: "11999998888",
  date: "2026-12-01",
  budget: "5000",
  budgetScope: "per-gift",
  eventDate: "2027-03-10",
  deadlineFlexibility: "flexivel",
  contactChannel: "email",
  logoStatus: "pronto",
  message: "Gravação a laser",
};

test("dados de contato nunca são persistidos", () => {
  const persisted = selectPersistableDraft(fullDraft);
  for (const field of ["name", "company", "email", "phone", "date"])
    assert.equal(field in persisted, false, `${field} vazou para o storage`);
  assert.equal(persisted.budget, "5000");
  assert.equal(persisted.eventDate, "2027-03-10");
  assert.equal(persisted.logoStatus, "pronto");
});

test("rascunho vazio não gera registro", () => {
  assert.equal(selectPersistableDraft({ name: "Ana" }), null);
  assert.equal(serializeDraft({ name: "Ana" }), null);
});

test("ida e volta preserva os campos da intenção", () => {
  const now = 1_800_000_000_000;
  const restored = readDraft(serializeDraft(fullDraft, now), now + 1000);
  assert.deepEqual(restored, {
    budget: "5000",
    budgetScope: "per-gift",
    eventDate: "2027-03-10",
    deadlineFlexibility: "flexivel",
    contactChannel: "email",
    logoStatus: "pronto",
    message: "Gravação a laser",
  });
});

test("rascunho expirado é descartado", () => {
  const now = 1_800_000_000_000;
  const raw = serializeDraft(fullDraft, now);
  assert.ok(readDraft(raw, now + DRAFT_TTL_MS - 1));
  assert.equal(readDraft(raw, now + DRAFT_TTL_MS + 1), null);
});

test("registro corrompido ou adulterado não quebra a página", () => {
  assert.equal(readDraft(null), null);
  assert.equal(readDraft(""), null);
  assert.equal(readDraft("nao e json"), null);
  assert.equal(readDraft("[]"), null);
  assert.equal(readDraft(JSON.stringify({ draft: { budget: "10" } })), null);
  assert.equal(readDraft(JSON.stringify({ savedAt: "agora", draft: {} })), null);
});

test("dado privado injetado no storage é descartado na leitura", () => {
  const raw = JSON.stringify({
    savedAt: 1_800_000_000_000,
    draft: { budget: "5000", email: "vazou@acme.com", phone: "11999998888" },
  });
  assert.deepEqual(readDraft(raw, 1_800_000_000_001), { budget: "5000" });
});

test("escopo de orçamento inválido é removido", () => {
  assert.deepEqual(selectPersistableDraft({ budgetScope: "por-pessoa" }), null);
  assert.deepEqual(selectPersistableDraft({ budget: "10", budgetScope: "total" }), {
    budget: "10",
    budgetScope: "total",
  });
});

test("mensagem de retomada explicita que o contato precisa ser redigitado", () => {
  assert.equal(draftRestoredMessage({}), "");
  assert.match(draftRestoredMessage({ budget: "5000" }), /o campo que você já tinha/);
  const message = draftRestoredMessage({ budget: "5000", message: "oi" });
  assert.match(message, /2 campos/);
  assert.match(message, /contato precisam ser digitados de novo/);
});