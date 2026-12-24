/**
 * Continuidade do rascunho de briefing (APV1-14).
 *
 * A seleção e os favoritos já sobrevivem ao recarregamento. O rascunho do
 * briefing também precisa sobreviver, mas com duas regras de privacidade:
 * dados de contato (nome, empresa, e-mail, telefone) nunca são gravados, e o
 * registro expira. Sem armazenamento o formulário continua utilizável em
 * memória — a falta de storage nunca quebra a experiência.
 */

export const DRAFT_STORAGE_KEY = "promo-premium-briefing-draft-v1";
export const DRAFT_TTL_MS = 7 * 24 * 60 * 60 * 1000;

/** Campos que descrevem a intenção da compra e são seguros de guardar. */
export const PERSISTABLE_FIELDS = [
  "budget",
  "budgetScope",
  "eventDate",
  "deadlineFlexibility",
  "contactChannel",
  "logoStatus",
  "message",
];

/** Campos de contato: nunca entram no armazenamento local. */
export const PRIVATE_FIELDS = ["name", "company", "email", "phone", "date"];

const BUDGET_SCOPES = new Set(["per-gift", "total"]);

const isRecord = (value) =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/**
 * Reduz o rascunho ao que pode ser persistido, descartando contato e valores
 * com tipo inesperado. Retorna `null` quando não há nada útil a guardar.
 */
export function selectPersistableDraft(draft) {
  if (!isRecord(draft)) return null;
  const picked = {};
  for (const field of PERSISTABLE_FIELDS) {
    const value = draft[field];
    if (typeof value !== "string" || value.trim() === "") continue;
    picked[field] = value;
  }
  if (typeof picked.budgetScope === "string" && !BUDGET_SCOPES.has(picked.budgetScope))
    delete picked.budgetScope;
  return Object.keys(picked).length ? picked : null;
}

/** Empacota o rascunho com a data de gravação para permitir expiração. */
export function serializeDraft(draft, now = Date.now()) {
  const payload = selectPersistableDraft(draft);
  if (!payload) return null;
  return JSON.stringify({ savedAt: now, draft: payload });
}

/**
 * Recupera o rascunho guardado, descartando expirado, corrompido ou com
 * qualquer campo privado que tenha vazado. Nunca lança: storage é opcional.
 */
export function readDraft(raw, now = Date.now(), ttl = DRAFT_TTL_MS) {
  if (typeof raw !== "string" || raw === "") return null;
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!isRecord(parsed) || !isRecord(parsed.draft)) return null;
  const savedAt = typeof parsed.savedAt === "number" ? parsed.savedAt : 0;
  if (!Number.isFinite(savedAt) || savedAt <= 0) return null;
  if (now - savedAt > ttl || savedAt > now) return null;
  const payload = selectPersistableDraft(parsed.draft);
  return payload && Object.keys(payload).length ? payload : null;
}

/** Texto curto para retomar sem confundir o visitante. */
export function draftRestoredMessage(draft) {
  const fields = draft ? Object.keys(selectPersistableDraft(draft) ?? {}).length : 0;
  if (!fields) return "";
  return `Retomamos ${fields === 1 ? "o campo que você já tinha preenchido" : `${fields} campos que você já tinha preenchido`} neste briefing. Os dados de contato precisam ser digitados de novo por segurança.`;
}