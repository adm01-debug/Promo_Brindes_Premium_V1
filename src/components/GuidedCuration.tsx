"use client";

import { useState } from "react";
import { ArrowRight, Compass, X } from "lucide-react";
import type { categories } from "@/lib/catalog";
import {
  CURATOR_STEPS,
  answeredStepCount,
  buildGuidedQuery,
  nextFilterToRelax,
  relaxationMessage,
} from "@/lib/guided-curation.mjs";

type Answers = Record<string, string | undefined>;

export type GuidedQuery = {
  occasions: string[];
  category: (typeof categories)[number];
  quantity: number | null;
  personalizable: boolean;
};

type GuidedCurationProps = {
  emptyResult?: boolean;
  onApply: (query: GuidedQuery) => void;
  onDismiss: () => void;
};

export function GuidedCuration({
  emptyResult = false,
  onApply,
  onDismiss,
}: GuidedCurationProps) {
  const [answers, setAnswers] = useState<Answers>({});
  const answered = answeredStepCount(answers);
  const relaxStep = emptyResult ? nextFilterToRelax(answers) : null;

  return (
    <section className="guided-curation" aria-labelledby="guided-title">
      <div className="guided-head">
        <p className="eyebrow">
          <Compass size={14} aria-hidden="true" /> Curadoria guiada
        </p>
        <h2 id="guided-title">
          {emptyResult
            ? "Vamos ajustar as respostas"
            : "Responda três perguntas e veja só o que serve"}
        </h2>
        <p className="guided-help">
          Tudo é opcional. Pule o que não importa e o catálogo continua
          completo.
        </p>
        <button
          type="button"
          className="text-button"
          onClick={onDismiss}
          aria-label="Fechar a curadoria guiada"
        >
          Fechar <X size={15} aria-hidden="true" />
        </button>
      </div>

      {relaxStep && (
        <p className="guided-empty" role="status">
          {relaxationMessage(answers, relaxStep)}
        </p>
      )}

      <div className="guided-steps">
        {CURATOR_STEPS.map((step) => (
          <fieldset key={step.id} className="guided-step">
            <legend>{step.question}</legend>
            <p className="guided-step-help">{step.help}</p>
            <div className="guided-options">
              {step.options.map((option) => {
                const active = answers[step.id] === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    className={active ? "guided-option active" : "guided-option"}
                    aria-pressed={active}
                    onClick={() =>
                      setAnswers((current) => ({
                        ...current,
                        [step.id]: active ? undefined : option.value,
                      }))
                    }
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>

      <div className="guided-actions">
        <button
          type="button"
          className="button button-gold"
          onClick={() =>
            onApply(buildGuidedQuery(answers) as GuidedQuery)
          }
        >
          Ver peças elegíveis <ArrowRight size={17} aria-hidden="true" />
        </button>
        {answered > 0 && (
          <button
            type="button"
            className="text-button"
            onClick={() => setAnswers({})}
          >
            Limpar respostas
          </button>
        )}
      </div>
    </section>
  );
}