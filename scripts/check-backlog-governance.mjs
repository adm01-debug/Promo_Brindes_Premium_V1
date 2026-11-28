import { existsSync, readFileSync } from "node:fs";

/**
 * Governança da documentação (APV1-29).
 *
 * Nenhum item fecha por o arquivo existir: cada linha do backlog precisa
 * apontar para evidência real (arquivo ou teste que existe no repositório),
 * ter dono, ter status classificado e não somar critérios incompatíveis.
 * Divergência vira falha do CI com ação explícita.
 */

const BACKLOG = "docs/BACKLOG_APROVEITAMENTO_V1.csv";
const OWNERS = new Set([
  "produto",
  "engenharia",
  "comercial",
  "conteudo",
  "design",
  "dados",
  "seguranca",
  "operacoes",
  "integração",
  "privacidade",
  "qa",
  "integração + segurança",
]);
const STATUS_CLASSES = ["implementado", "parcial", "recomendado"];
const EVIDENCE_EXTENSIONS = /\.(mjs|ts|tsx|js|json|sql|md|csv|yml|yaml)$/;
const EVIDENCE_DIRS = ["src/", "api/", "scripts/", "tests/", "e2e/", "supabase/", "docs/", ".github/"];

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    if (quoted) {
      if (char === '"') {
        if (text[index + 1] === '"') {
          field += '"';
          index += 1;
        } else quoted = false;
      } else field += char;
    } else if (char === '"') quoted = true;
    else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (char !== "\r") field += char;
  }
  if (field.length ||row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

function evidencePaths(cell) {
  const found = [];
  for (const raw of String(cell ?? "").split(/[\s,;+]+/)) {
    const token = raw.replace(/[`"()]/g, "").trim();
    if (!token || !token.includes("/")) continue;
    if (!EVIDENCE_EXTENSIONS.test(token)) continue;
    if (!EVIDENCE_DIRS.some((dir) => token.startsWith(dir))) continue;
    found.push(token);
  }
  return found;
}

function classifyStatus(status) {
  const text = String(status ?? "").toLowerCase();
  if (text.startsWith("implementado")) return "implementado";
  if (text.startsWith("parcial")) return "parcial";
  if (text.startsWith("recomendado")) return "recomendado";
  return null;
}

const rows = parseCsv(readFileSync(BACKLOG, "utf8"));
const header = rows.shift();
const expectedHeader = [
  "id",
  "titulo",
  "prioridade",
  "etapas",
  "origem",
  "lacuna_premium",
  "adaptacao",
  "dependencias",
  "aceitacao",
  "responsavel_sugerido",
  "onda",
  "status",
];
const problems = [];

if (header.join(",") !== expectedHeader.join(","))
  problems.push(
    `cabeçalho do backlog mudou: esperado ${expectedHeader.join(",")} | encontrado ${header.join(",")}`,
  );

const seen = new Set();
for (const row of rows) {
  if (!row.length || !row[0]) continue;
  const item = Object.fromEntries(header.map((key, index) => [key, row[index] ?? ""]));
  const label = item.id || "(linha sem id)";

  if (seen.has(item.id)) problems.push(`${label}: id duplicado`);
  seen.add(item.id);

  if (!/^APV1-\d{2}$/.test(item.id))
    problems.push(`${label}: id fora do padrão APV1-NN`);

  if (!item.aceitacao?.trim())
    problems.push(`${label}: sem critério de aceitação — não pode fechar`);

  if (!item.responsavel_sugerido?.trim())
    problems.push(`${label}: sem dono (responsável)`);

  const statusClass = classifyStatus(item.status);
  if (!statusClass)
    problems.push(
      `${label}: status "${item.status}" não classificado em ${STATUS_CLASSES.join(", ")}`,
    );

  const evidence = evidencePaths(item.origem);
  const missing = evidence.filter((path) => !existsSync(path));

  if (statusClass === "implementado" ||statusClass === "parcial") {
    if (evidence.length === 0)
      problems.push(
        `${label}: status ${statusClass} sem nenhum caminho de evidência em "origem"`,
      );
  }

  // Caminho herdado da V1 (não existe neste repositório) só é aceitável
  // enquanto o item NÃO foi declarado implementado: aí ele é o motivo da
  // lacuna, não prova de entrega.
  if (statusClass === "implementado" &&missing.length)
    problems.push(
      `${label}: declarado implementado mas a evidência não existe: ${missing.join(", ")}`,
    );

  if (statusClass === "parcial" &&item.status.toLowerCase().includes("implementado") === false &&missing.length)
    problems.push(
      `${label}: parcial com evidência inexistente: ${missing.join(", ")}`,
    );

  if (statusClass === "recomendado" &&evidence.length && missing.length === evidence.length)
    problems.push(
      `${label}: recomendado aponta só para caminhos inexistentes (${evidence.join(", ")}) — atualize a origem para o código real`,
    );
}

// Métricas nunca somam critérios incompatíveis: cada item conta em uma classe.
const counts = { implementado: 0, parcial: 0, recomendado: 0 };
for (const row of rows) {
  if (!row.length || !row[0]) continue;
  const statusClass = classifyStatus(row[header.indexOf("status")]);
  if (statusClass) counts[statusClass] += 1;
}
const total = rows.filter((row) => row[0]).length;
if (counts.implementado + counts.parcial + counts.recomendado !== total)
  problems.push(
    `métricas somam ${counts.implementado + counts.parcial + counts.recomendado} de ${total} itens`,
  );

if (problems.length) {
  console.error(`Governança do backlog reprovada (${problems.length} divergência(s)):`);
  for (const problem of problems) console.error(` - ${problem}`);
  process.exit(1);
}

console.log(
  `OK: ${total} itens; ${counts.implementado} implementados, ${counts.parcial} parciais, ${counts.recomendado} recomendados; todo item tem dono, aceitação, status classificado e evidência existente quando entregue.`,
);