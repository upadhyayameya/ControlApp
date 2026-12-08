"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import { Badge, Button, Card } from "@/components/ui/primitives";
import { ExamRunner } from "@/components/cdp/ExamRunner";
import { Results } from "@/components/cdp/Results";
import { ScoreBars } from "@/components/cdp/ScoreBars";
import { domains } from "@/data/cdp/blueprint";
import { questions } from "@/data/cdp/questions";
import {
  FULL_EXAM,
  TARGET_PCT,
  buildExam,
  domainStrength,
  formatClock,
  scoreExam,
  summarize,
  updateMissed,
  type AttemptSummary,
  type BuildOptions,
  type ExamResult,
  type ExamSession,
} from "@/lib/cdp/exam";
import {
  clearProgress,
  loadHistory,
  loadMissed,
  loadSession,
  pushHistory,
  saveMissed,
  saveSession,
} from "@/lib/cdp/storage";

const noopSubscribe = () => () => {};

/** Renders only in the browser: everything here reads localStorage. */
export function PracticeApp() {
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const params = useSearchParams();
  if (!mounted) {
    return <p className="py-20 text-center text-muted">Loading practice test…</p>;
  }
  const domain = domains.find((d) => d.slug === params.get("domain"))?.slug ?? null;
  return <Practice initialDomain={domain} />;
}

type View =
  | { kind: "home" }
  | { kind: "exam" }
  | { kind: "results"; session: ExamSession; result: ExamResult };

function Practice({ initialDomain }: { initialDomain: string | null }) {
  const [session, setSession] = useState<ExamSession | null>(() => loadSession());
  const [history, setHistory] = useState<AttemptSummary[]>(() => loadHistory());
  const [missed, setMissed] = useState<string[]>(() => loadMissed());
  const [view, setView] = useState<View>({ kind: "home" });
  const [lastBuild, setLastBuild] = useState<BuildOptions | null>(null);
  const [error, setError] = useState<string | null>(null);
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    saveSession(session);
  }, [session]);

  const scrollTop = () => topRef.current?.scrollIntoView({ block: "start" });

  const start = (opts: BuildOptions) => {
    try {
      const s = buildExam(opts);
      setLastBuild(opts);
      setSession(s);
      setView({ kind: "exam" });
      setError(null);
      scrollTop();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not start the exam.");
    }
  };

  const submit = (s: ExamSession) => {
    const finishedAt = new Date().toISOString();
    const done = { ...s, submittedAt: finishedAt };
    const result = scoreExam(done);
    setHistory(pushHistory(summarize(done, result, finishedAt)));
    const nextMissed = updateMissed(missed, result);
    saveMissed(nextMissed);
    setMissed(nextMissed);
    setSession(null);
    setView({ kind: "results", session: done, result });
    scrollTop();
  };

  if (view.kind === "exam" && session) {
    return (
      <div ref={topRef} className="scroll-mt-24">
        <ExamRunner
          session={session}
          onChange={setSession}
          onSubmit={submit}
          onExit={() => {
            setView({ kind: "home" });
            scrollTop();
          }}
        />
      </div>
    );
  }

  if (view.kind === "results") {
    return (
      <div ref={topRef} className="scroll-mt-24">
        <Results
          session={view.session}
          result={view.result}
          onRetake={() => (lastBuild ? start({ ...lastBuild, seed: undefined, ids: lastBuild.mode === "missed" ? missed : lastBuild.ids }) : setView({ kind: "home" }))}
          onDrill={(slug) => start({ mode: "domain", domainSlugs: [slug], count: 0, instantFeedback: true })}
          onHome={() => {
            setView({ kind: "home" });
            scrollTop();
          }}
        />
      </div>
    );
  }

  return (
    <div ref={topRef} className="scroll-mt-24">
      <Home
        session={session}
        history={history}
        missed={missed}
        initialDomain={initialDomain}
        error={error}
        onStart={start}
        onResume={() => {
          setView({ kind: "exam" });
          scrollTop();
        }}
        onDiscard={() => setSession(null)}
        onReset={() => {
          clearProgress();
          setSession(null);
          setHistory([]);
          setMissed([]);
        }}
      />
    </div>
  );
}

function Home({
  session,
  history,
  missed,
  initialDomain,
  error,
  onStart,
  onResume,
  onDiscard,
  onReset,
}: {
  session: ExamSession | null;
  history: AttemptSummary[];
  missed: string[];
  initialDomain: string | null;
  error: string | null;
  onStart: (o: BuildOptions) => void;
  onResume: () => void;
  onDiscard: () => void;
  onReset: () => void;
}) {
  const [fullInstant, setFullInstant] = useState(false);
  const [picked, setPicked] = useState<string[]>(initialDomain ? [initialDomain] : []);
  const [drillCount, setDrillCount] = useState(0);
  const [drillInstant, setDrillInstant] = useState(true);
  const [confirmReset, setConfirmReset] = useState(false);
  const strength = domainStrength(history);
  const answeredInSession = session ? session.answers.filter((a) => a !== null).length : 0;

  const togglePick = (slug: string) =>
    setPicked((p) => (p.includes(slug) ? p.filter((s) => s !== slug) : [...p, slug]));

  return (
    <div className="space-y-14">
      {error && (
        <p role="alert" className="rounded-xl border border-warn-fg/30 bg-warn-bg p-4 text-sm text-warn-fg">
          {error}
        </p>
      )}

      {session && (
        <Card className="flex flex-wrap items-center justify-between gap-4 border-accent/50">
          <div>
            <p className="text-sm text-muted">In progress</p>
            <p className="mt-1 text-lg font-medium">{session.label}</p>
            <p className="mt-1 text-sm text-muted">
              {answeredInSession} of {session.items.length} answered ·{" "}
              {session.timeLimitSec !== null
                ? `${formatClock(session.timeLimitSec - session.elapsedSec)} left`
                : `${formatClock(session.elapsedSec)} elapsed`}
            </p>
          </div>
          <div className="flex gap-3">
            <Button onClick={onResume}>Resume</Button>
            <Button variant="secondary" onClick={onDiscard}>
              Discard
            </Button>
          </div>
        </Card>
      )}

      <section aria-labelledby="modes">
        <h2 id="modes" className="text-2xl font-semibold">
          Choose a practice mode
        </h2>
        <p className="mt-2 text-muted">
          {questions.length} original questions mapped to all 32 blueprint subdomains. Answer order is shuffled every attempt.
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card>
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-xl font-semibold">Full mock exam</h3>
              <Badge tone="accent">Exam conditions</Badge>
            </div>
            <p className="mt-3 leading-relaxed text-muted">
              {FULL_EXAM.questions} questions drawn exactly to the blueprint weights, {FULL_EXAM.minutes}-minute timer,
              scored at the end. Flag questions and come back to them.
            </p>
            <label className="mt-5 flex items-center gap-3 text-sm">
              <input type="checkbox" checked={fullInstant} onChange={(e) => setFullInstant(e.target.checked)} className="h-4 w-4 accent-[var(--accent)]" />
              Show answers as I go (study mode)
            </label>
            <Button className="mt-6" onClick={() => onStart({ mode: "full", instantFeedback: fullInstant })}>
              Start full mock
            </Button>
          </Card>

          <Card>
            <h3 className="text-xl font-semibold">Quick quiz</h3>
            <p className="mt-3 leading-relaxed text-muted">
              20 questions across all eight domains, weighted like the real exam. Untimed, with the answer and explanation
              after each question. Good for a daily session.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button onClick={() => onStart({ mode: "quick", count: 20 })}>Start 20 questions</Button>
              <Button variant="secondary" onClick={() => onStart({ mode: "quick", count: 50 })}>
                50 questions
              </Button>
            </div>
          </Card>

          <Card>
            <h3 className="text-xl font-semibold">Domain drill</h3>
            <p className="mt-3 leading-relaxed text-muted">Focus on one or more domains.</p>
            <div role="group" aria-label="Domains to drill" className="mt-5 flex flex-wrap gap-2">
              {domains.map((d) => (
                <button
                  key={d.slug}
                  type="button"
                  aria-pressed={picked.includes(d.slug)}
                  onClick={() => togglePick(d.slug)}
                  className={`rounded-full border px-3 py-1.5 text-sm ${
                    picked.includes(d.slug) ? "border-fg bg-fg text-bg" : "border-line hover:border-fg"
                  }`}
                >
                  {d.n}. {d.title}
                </button>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-5 text-sm">
              <label className="flex items-center gap-2">
                Questions
                <select
                  value={drillCount}
                  onChange={(e) => setDrillCount(Number(e.target.value))}
                  className="rounded-lg border border-line bg-bg px-3 py-1.5"
                >
                  <option value={0}>All available</option>
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                </select>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={drillInstant} onChange={(e) => setDrillInstant(e.target.checked)} className="h-4 w-4 accent-[var(--accent)]" />
                Instant feedback
              </label>
            </div>
            <Button
              className="mt-6"
              disabled={picked.length === 0}
              onClick={() => onStart({ mode: "domain", domainSlugs: picked, count: drillCount, instantFeedback: drillInstant })}
            >
              {picked.length ? "Start drill" : "Pick a domain"}
            </Button>
          </Card>

          <Card>
            <h3 className="text-xl font-semibold">Review missed</h3>
            <p className="mt-3 leading-relaxed text-muted">
              Every question you get wrong is saved here until you answer it correctly.
            </p>
            <p className="mt-5 font-mono text-3xl tabular-nums">{missed.length}</p>
            <p className="text-sm text-muted">question{missed.length === 1 ? "" : "s"} to revisit</p>
            <Button className="mt-6" disabled={missed.length === 0} onClick={() => onStart({ mode: "missed", ids: missed })}>
              Review missed
            </Button>
          </Card>
        </div>
      </section>

      <section aria-labelledby="progress" className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h2 id="progress" className="text-2xl font-semibold">
            Your strength by domain
          </h2>
          <p className="mt-2 text-sm text-muted">Accuracy across every attempt saved in this browser.</p>
          <div className="mt-6">
            {history.length === 0 ? (
              <p className="rounded-xl border border-dashed border-line p-6 text-sm text-muted">
                Finish a quiz or mock and your accuracy for each domain appears here.
              </p>
            ) : (
              <ScoreBars
                caption="Accuracy by domain across saved attempts"
                target={TARGET_PCT}
                rows={strength.map((d) => ({
                  key: d.n,
                  label: `${d.n}. ${d.title}`,
                  href: `/cdp/domains/${d.slug}`,
                  value: d.pct,
                  valueText: d.pct === null ? "—" : `${d.pct}% · ${d.total} Qs`,
                }))}
              />
            )}
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-semibold">Recent attempts</h2>
          {history.length === 0 ? (
            <p className="mt-6 text-sm text-muted">No attempts yet.</p>
          ) : (
            <table className="mt-6 w-full text-left text-sm">
              <caption className="sr-only">Recent practice attempts</caption>
              <thead className="text-xs text-muted">
                <tr>
                  <th scope="col" className="pb-2 font-medium">Date</th>
                  <th scope="col" className="pb-2 font-medium">Attempt</th>
                  <th scope="col" className="pb-2 text-right font-medium">Score</th>
                </tr>
              </thead>
              <tbody>
                {history.slice(0, 10).map((a) => (
                  <tr key={`${a.id}-${a.finishedAt}`} className="border-t border-line">
                    <td className="py-2.5 pr-3 text-muted">
                      {new Date(a.finishedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                    </td>
                    <td className="py-2.5 pr-3">{a.label}</td>
                    <td className="py-2.5 text-right font-mono tabular-nums">
                      {a.pct}% <span className="text-muted">({a.correct}/{a.total})</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {history.length + missed.length > 0 && (
            <div className="mt-8 text-sm">
              {confirmReset ? (
                <span className="flex flex-wrap items-center gap-3">
                  Delete all saved attempts and missed questions?
                  <Button variant="secondary" className="px-4! py-1.5!" onClick={() => { onReset(); setConfirmReset(false); }}>
                    Yes, reset
                  </Button>
                  <Button variant="ghost" onClick={() => setConfirmReset(false)}>
                    Cancel
                  </Button>
                </span>
              ) : (
                <button type="button" onClick={() => setConfirmReset(true)} className="text-muted underline underline-offset-4 hover:text-fg">
                  Reset my progress
                </button>
              )}
            </div>
          )}
          <p className="mt-6 text-xs leading-relaxed text-muted">
            Progress is stored only in this browser (localStorage). Nothing is sent to Watt on Earth.
          </p>
        </div>
      </section>
    </div>
  );
}
