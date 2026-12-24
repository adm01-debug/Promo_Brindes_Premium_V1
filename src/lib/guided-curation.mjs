/**
 * Curadoria guiada (APV1-03).
 *
 * Perguntas opcionais que viram filtros JÁ existentes do catálogo. Nada de
 * motor paralelo: o resultado é um CatalogQuery que o Storefront aplica pelo
 * mesmo caminho de loadCatalog.
 *
 * Regras:
 * - toda etapa é opcional: pular não bloqueia nem zera o catálogo;
 * - pergunta respondida é filtro aplicado, nunca "sugestão";
 * - zero resultado sempre vem com saída útil (o que afrouxar primeiro).
 */

export const CURATOR_STEPS = [
  {
    id: "audience",
    question: "Para quem é o presente?",
    help: "Isso define a ocasião usada na curadoria.",
    options: [
      { value: "equipe", label: "Minha equipe", occasions: ["conquistas-memoraveis"] },
      { value: "clientes", label: "Meus clientes", occasions: ["relacoes-que-permanecem"] },
      { value: "novas-pessoas", label: "Quem está chegando", occasions: ["boas-vindas"] },
      { value: "parceiros", label: "Parceiros e convidados", occasions: ["arte-de-receber", "novos-destinos"] },
    ],
  },
  {
    id: "moment",
    question: "Qual o momento?",
    help: "Filtra pela coleção editorial correspondente.",
    options: [
      { value: "fim-de-ano", label: "Fim de ano", occasions: ["relacoes-que-permanecem"] },
      { value: "resultado", label: "Resultado alcançado", occasions: ["conquistas-memoraveis"] },
      { value: "onboarding", label: "Primeiro dia", occasions: ["boas-vindas"] },
      { value: "encontro", label: "Encontro ou evento", occasions: ["arte-de-receber"] },
    ],
  },
  {
    id: "tone",
    question: "Que tom a peça deve ter?",
    help: "Escolhe a categoria principal do catálogo.",
    options: [
      { value: "executivo", label: "Discreto e executivo", category: "Escrita" },
      { value: "cotidiano", label: "Presente no dia a dia", category: "Lifestyle" },
      { value: "conjunto", label: "Um conjunto completo", category: "Kits & experiências" },
    ],
  },
  {
    id: "volume",
    question: "Quantas peças, por pessoa?",
    help: "Só mostra peças que atendem ao mínimo por pessoa.",
    options: [
      { value: "1", label: "Uma peça", quantity: 1 },
      { value: "5", label: "Até 5", quantity: 5 },
      { value: "10", label: "Até 10", quantity: 10 },
      { value: "25", label: "25 ou mais", quantity: 25 },
    ],
  },
  {
    id: "personalization",
    question: "Precisa de personalização?",
    help: "Mostra apenas peças com aplicação de marca.",
    options: [
      { value: "sim", label: "Sim, com a minha marca", personalizable: true },
      { value: "indiferente", label: "Tanto faz", personalizable: false },
    ],
  },
];

/** Respostas: { audience?: "equipe", tone?: "executivo", ... } */
export function buildGuidedQuery(answers = {}) {
  const occasions = [];
  let category = "Todos";
  let quantity = null;
  let personalizable = false;
  for (const step of CURATOR_STEPS) {
    const value = answers[step.id];
    if (value === undefined || value === null || value === "") continue;
    const option = step.options.find((entry) => entry.value === value);
    if (!option) continue;
    for (const occasion of option.occasions ?? [])
      if (!occasions.includes(occasion)) occasions.push(occasion);
    if (option.category) category = option.category;
    if (option.quantity !== undefined) quantity = option.quantity;
    if (option.personalizable !== undefined)
      personalizable = option.personalizable;
  }
  return { occasions, category, quantity, personalizable };
}

export function answeredStepCount(answers = {}) {
  return CURATOR_STEPS.filter((step) => {
    const value = answers[step.id];
    return value !== undefined && value !== null && value !== "";
  }).length;
}

export function isComplete(answers = {}) {
  return answeredStepCount(answers) === CURATOR_STEPS.length;
}

/**
 * Quando a curadoria guiada não devolve nada, diz o que afrouxar primeiro.
 * Devolve o id da etapa a soltar, do filtro mais restritivo ao menos.
 */
export function nextFilterToRelax(answers = {}) {
  const query = buildGuidedQuery(answers);
  if (query.occasions.length > 1) return "moment";
  if (query.category !== "Todos" && query.occasions.length) return "tone";
  if (query.category !== "Todos") return "tone";
  if (query.occasions.length) return "audience";
  if (query.quantity !== null) return "volume";
  if (query.personalizable) return "personalization";
  return null;
}

export function relaxationMessage(answers = {}, stepId = nextFilterToRelax(answers)) {
  if (!stepId) return "";
  const step = CURATOR_STEPS.find((entry) => entry.id === stepId);
  if (!step) return "";
  return `Nenhuma peça atende a todas as respostas. Tente variar "${step.question}"`;
}