"use client";

import { getDomain } from "@/data/cem/domains";
import { OPTION_LETTERS, correctDisplayIndex, type PreparedQuestion } from "@/lib/cem/quiz";

/**
 * One multiple-choice question. When `revealed` is true the correct answer is marked (with text,
 * not colour alone) and the explanation is shown.
 */
export function QuestionCard({
  item,
  index,
  count,
  selected,
  onSelect,
  revealed = false,
  headingRef,
}: {
  item: PreparedQuestion;
  index: number;
  count: number;
  selected: number | null;
  onSelect?: (displayIndex: number) => void;
  revealed?: boolean;
  headingRef?: React.Ref<HTMLHeadingElement>;
}) {
  const { question, order } = item;
  const domain = getDomain(question.domain);
  const right = correctDisplayIndex(item);
  const name = `q-${question.id}`;

  return (
    <fieldset className="min-w-0" aria-labelledby={`${name}-label`}>
      <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
        Question {index + 1} of {count}
        {domain && (
          <>
            {" "}
            · <span className="text-accent">{domain.number}. {domain.title}</span>
          </>
        )}
      </p>
      <h2
        ref={headingRef}
        id={`${name}-label`}
        tabIndex={-1}
        className="mt-3 text-xl font-semibold leading-snug tracking-tight focus:outline-none sm:text-2xl"
      >
        {question.q}
      </h2>

      <ul className="mt-6 space-y-3">
        {order.map((optIndex, displayIndex) => {
          const isSelected = selected === displayIndex;
          const isRight = displayIndex === right;
          let state = "border-line hover:border-fg";
          if (revealed && isRight) state = "border-good bg-good/10";
          else if (revealed && isSelected) state = "border-poor bg-poor/10";
          else if (isSelected) state = "border-fg bg-bg-subtle";
          return (
            <li key={optIndex}>
              <label
                className={`flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-3 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--focus)] ${state} ${revealed ? "cursor-default" : ""}`}
              >
                <input
                  type="radio"
                  name={name}
                  className="sr-only"
                  checked={isSelected}
                  disabled={revealed}
                  onChange={() => onSelect?.(displayIndex)}
                />
                <span
                  aria-hidden="true"
                  className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold ${
                    isSelected ? "border-fg bg-fg text-bg" : "border-line text-muted"
                  }`}
                >
                  {OPTION_LETTERS[displayIndex]}
                </span>
                <span className="leading-relaxed">
                  {question.options[optIndex]}
                  {revealed && isRight && <span className="ml-2 text-sm font-medium">✓ Correct answer</span>}
                  {revealed && isSelected && !isRight && <span className="ml-2 text-sm font-medium">✗ Your answer</span>}
                </span>
              </label>
            </li>
          );
        })}
      </ul>

      {revealed && (
        <div className="mt-6 rounded-xl border border-line bg-bg-subtle p-4 text-sm leading-relaxed" role="status">
          <p className="font-medium">
            {selected === null ? "Not answered." : selected === right ? "Correct." : `Incorrect. The answer is ${OPTION_LETTERS[right]}.`}
          </p>
          <p className="mt-2 text-muted">{question.explanation}</p>
        </div>
      )}
    </fieldset>
  );
}
