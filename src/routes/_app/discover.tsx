import { useMemo, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Database,
  FileText,
  GitBranch,
  Loader2,
  MessageSquareText,
  Search,
  Sparkles,
  Ticket,
} from "lucide-react";
import { RECENT_APPS, SUGGESTED_QUESTIONS } from "@/lib/bankx-data";
import { Pathways } from "@/components/bankx/Pathways";
import { PageHeader } from "@/components/bankx/Shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/discover")({
  head: () => ({
    meta: [
      { title: "Discover Knowledge · BANKX Connected Intelligence" },
      {
        name: "description",
        content: "Ask questions across banking applications and sample evidence.",
      },
      { property: "og:title", content: "Discover Knowledge · BANKX" },
      {
        property: "og:description",
        content: "Explore answers across banking applications and evidence.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Discover,
});

type AnswerContent = {
  summary: string;
  detail: string;
  evidence: Array<{ source: string; reference: string }>;
};
type ChatEntry = { question: string; response: string };
type Status = "idle" | "loading" | "answer";

function makeAnswer(question: string, scope: string): AnswerContent {
  const normalized = question.toLowerCase();
  let summary = `For “${question}”, the sample bank map points to application ownership, dependencies and linked evidence.`;
  let detail = `Review the selected application scope${scope === "all" ? " across the bank" : ` (${scope})`}, then follow the listed dependencies to understand where the process starts and where its output is used.`;
  let evidence = [
    { source: "CMDB", reference: "Application dependency map · sample" },
    { source: "ServiceNow", reference: "Change and incident records · sample" },
  ];

  if (
    normalized.includes("settlement") ||
    normalized.includes("ledger") ||
    normalized.includes("trade") ||
    normalized.includes("ws-bus-date")
  ) {
    summary =
      "TRDSETL1 writes matched trades to SETLFILE. GLPOST01 reads that file and creates the corresponding general ledger entries.";
    detail =
      "At end of day, TRDSETL1 writes one record for each settled trade to SETLFILE. GLPOST01 is scheduled after settlement completes, reads the file and maps each record to debit and credit entries using the business date.";
    evidence = [
      { source: "GitHub", reference: "TRDSETL1/src/write-setlfile.cbl · sample" },
      { source: "CMDB", reference: "TRDSETL1 → SETLFILE → GLPOST01 · sample" },
      { source: "ServiceNow", reference: "CHG0041823 · sample change record" },
    ];
  } else if (normalized.includes("tax") || normalized.includes("interest")) {
    summary =
      "INPOSTT2 posts interest amounts, while TAXCALC applies the related tax calculation before ledger posting.";
    detail =
      "The sample application map links interest posting to tax computation and the general ledger. Confirm the business date and downstream posting schedule when tracing a specific entry.";
    evidence = [
      { source: "CMDB", reference: "INPOSTT2 → TAXCALC → GLPOST01 · sample" },
      { source: "GitHub", reference: "Interest and tax calculation modules · sample" },
    ];
  } else if (normalized.includes("recon") || normalized.includes("break")) {
    summary =
      "The sample reconciliation pathway compares settlement output with ledger entries and flags unmatched records for review.";
    detail =
      "Start with the settlement output, then compare the business date and posting totals against the ledger. Unmatched records should be traced to the related operational incident or change record.";
    evidence = [
      { source: "CMDB", reference: "Settlement and ledger dependency · sample" },
      { source: "ServiceNow", reference: "Reconciliation follow-up · sample" },
    ];
  }

  return { summary, detail, evidence };
}

function Discover() {
  const navigate = useNavigate();
  const [appQuery, setAppQuery] = useState("");
  const [selectedApp, setSelectedApp] = useState<string | null>(null);
  const [question, setQuestion] = useState("");
  const [chatInput, setChatInput] = useState("");
  const [asked, setAsked] = useState("");
  const [scope, setScope] = useState("all");
  const [status, setStatus] = useState<Status>("idle");
  const [answer, setAnswer] = useState<AnswerContent | null>(null);
  const [history, setHistory] = useState<Array<ChatEntry>>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showDetail, setShowDetail] = useState(false);
  const [showEvidence, setShowEvidence] = useState(false);

  const apps = useMemo(
    () =>
      RECENT_APPS.filter(
        (app) =>
          (!appQuery || `${app.name} ${app.code}`.toLowerCase().includes(appQuery.toLowerCase())),
      ),
    [appQuery],
  );

  const ask = (text: string) => {
    const trimmed = text.trim();
    if (trimmed.length === 0) {
      toast.error("Type a question first");
      return;
    }
    setAsked(trimmed);
    setStatus("loading");
    setShowDetail(false);
    setShowEvidence(false);
    window.setTimeout(() => {
      const nextAnswer = makeAnswer(trimmed, scope);
      setAnswer(nextAnswer);
      setCurrentQuestion(history.length);
      setHistory((entries) => [...entries, { question: trimmed, response: nextAnswer.summary }]);
      setStatus("answer");
      setQuestion("");
      setChatInput("");
    }, 450);
  };

  return (
    <div className="mx-auto max-w-[1400px]">
      <PageHeader
        crumbs={[{ label: "Home", to: "/dashboard" }, { label: "Discover Knowledge" }]}
        title="Discover Knowledge"
        titleClassName="text-[15px] md:text-[19px]"
        description="Ask the bank a question across its applications and evidence."
      />
      <Pathways active="discover" />

      <section className="mt-8" aria-label="Recent Application">
        <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-display text-lg font-semibold">Recent Application</h2>
        </div>
        {apps.length === 0 ? (
          <div className="rounded-lg border border-dashed border-border p-7 text-center text-sm text-muted-foreground">
            No applications match that search.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6">
            {apps.map((app) => {
              const selected = selectedApp === app.id;
              return (
                <Button
                  key={app.id}
                  type="button"
                  variant="outline"
                  onClick={() => {
                    if (app.id === "gl") {
                      void navigate({ to: "/discover/gl-posting" });
                      return;
                    }
                    const nextSelected = selected ? null : app.id;
                    setSelectedApp(nextSelected);
                    setScope(nextSelected === null ? "all" : app.code);
                  }}
                  aria-pressed={selected}
                  className={cn(
                    "h-auto min-h-24 w-full flex-col items-start justify-start whitespace-normal p-2.5 text-left",
                    selected && "border-primary bg-primary/5",
                  )}
                >
                  <span className="flex size-10 items-center justify-center rounded-lg bg-muted">
                    <app.icon className="size-6! text-primary" />
                  </span>
                  <span className="mt-2 line-clamp-2 text-[13px] font-semibold text-foreground">
                    {app.name}
                  </span>
                  <span className="mt-1 font-mono text-xs font-normal text-muted-foreground">
                    {app.code}
                  </span>
                </Button>
              );
            })}
          </div>
        )}
      </section>

      <section
        className="mt-6 rounded-lg border border-border bg-card p-4"
        aria-label="Ask a question"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 font-display text-lg font-semibold">
            <Sparkles className="size-4 text-primary" /> Ask a Question
          </h2>
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            ask(question);
          }}
          className="mt-3 flex items-center gap-2 rounded-lg border border-border bg-background/70 px-3 py-1.5 focus-within:border-primary/60"
        >
          <Textarea
            value={question}
            onChange={(event) => {
              setQuestion(event.target.value);
            }}
            rows={1}
            aria-label="Your question"
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                ask(question);
              }
            }}
            placeholder="Ask about a bank application or process."
            className="h-9 max-h-9 min-h-9 flex-1 resize-none border-0 px-0 py-1 shadow-none focus-visible:ring-0"
          />
          <div className="flex shrink-0 items-center gap-2">
            {question && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => {
                  setQuestion("");
                }}
                aria-label="Clear question"
              >
                <span aria-hidden="true">×</span>
              </Button>
            )}
            <Button type="submit" disabled={status === "loading"} className="ml-auto h-9">
              {status === "loading" ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <>
                  Ask <ArrowRight className="size-4" />
                </>
              )}
            </Button>
          </div>
        </form>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted-foreground">Try</span>
          {SUGGESTED_QUESTIONS.map((suggestion) => (
            <Button
              key={suggestion}
              type="button"
              variant="outline"
              size="sm"
              disabled={status === "loading"}
              onClick={() => {
                ask(suggestion);
              }}
              className="h-auto whitespace-normal py-1 text-left"
            >
              {suggestion}
            </Button>
          ))}
        </div>
      </section>

      <section className="mt-6" aria-live="polite">
        {status === "idle" && (
          <div className="flex items-center gap-3 rounded-lg border border-dashed border-border p-5 text-sm text-muted-foreground">
            <MessageSquareText className="size-5 shrink-0" /> Your integrated summary will appear
            here.
          </div>
        )}
        {status === "loading" && (
          <div className="rounded-lg border border-border bg-card p-5">
            <p className="flex items-center gap-2 text-sm text-primary">
              <Loader2 className="size-4 animate-spin" /> Preparing a summary for “{asked}”…
            </p>
          </div>
        )}
        {status === "answer" && answer && (
          <section aria-label="Integrated Summary">
            <article className="rounded-xl border border-border border-l-4 border-l-primary bg-card p-5 shadow-sm">
              <div className="flex flex-wrap items-center gap-3">
                <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10">
                  <Sparkles className="size-4 text-primary" />
                </span>
                <h2 className="text-sm font-bold uppercase tracking-wide">Integrated Summary</h2>
                <div className="ml-auto flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase">
                  <span className="rounded-full bg-muted px-3 py-1">AI Insight</span>
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-primary">
                    Technical · Business
                  </span>
                  <span className="rounded-full border border-border px-3 py-1">High</span>
                </div>
              </div>
              <p className="mt-4 text-base leading-relaxed">{answer.summary}</p>
              <p className="mt-2 text-xs text-muted-foreground">Question: {asked}</p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setShowDetail((visible) => !visible);
                  }}
                  aria-expanded={showDetail}
                  className="border-2 border-foreground/80 font-semibold"
                >
                  {showDetail ? "Hide detailed answer" : "Show detailed answer"}
                </Button>
                <Button
                  type="button"
                  onClick={() => {
                    setShowEvidence((visible) => !visible);
                  }}
                  aria-expanded={showEvidence}
                  className="font-semibold"
                >
                  <FileText className="size-4" /> {showEvidence ? "Hide Evidence" : "Show Evidence"}
                </Button>
              </div>
              {showDetail && (
                <div className="mt-4 border-t border-border pt-4">
                  <h3 className="text-sm font-semibold">Detailed answer</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {answer.detail}
                  </p>
                </div>
              )}
              {showEvidence && (
                <div className="mt-4 border-t border-border pt-4">
                  <h3 className="text-sm font-semibold">Evidence</h3>
                  <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {answer.evidence.map((item) => (
                      <li
                        key={`${item.source}-${item.reference}`}
                        className="flex gap-2 rounded-lg border border-border p-3 text-sm"
                      >
                        {item.source === "GitHub" ? (
                          <GitBranch className="mt-0.5 size-4 shrink-0 text-primary" />
                        ) : item.source === "ServiceNow" ? (
                          <Ticket className="mt-0.5 size-4 shrink-0 text-primary" />
                        ) : (
                          <Database className="mt-0.5 size-4 shrink-0 text-primary" />
                        )}
                        <span className="min-w-0">
                          <span className="block font-medium">{item.source}</span>
                          <span className="block break-words text-xs text-muted-foreground">
                            {item.reference}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>

            <section className="border-t border-border py-5" aria-label="Question chat">
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <MessageSquareText className="size-4 text-primary" /> Conversation
              </h3>
              <ol role="log" aria-live="polite" className="mt-4 space-y-3">
                {history.map((entry, index) => (
                  <li
                    key={`${entry.question}-${index}`}
                    data-active={index === currentQuestion ? "true" : "false"}
                    className={cn(
                      "rounded-lg border border-border p-3",
                      index === currentQuestion && "border-primary",
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-muted-foreground">
                        Question {index + 1}
                      </p>
                      <div className="flex gap-2 text-[11px] text-muted-foreground">
                        {index === 0 && <span>First</span>}
                        {index === history.length - 1 && <span>Latest</span>}
                      </div>
                    </div>
                    <p className="mt-1 text-sm font-medium">{entry.question}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {entry.response}
                    </p>
                  </li>
                ))}
              </ol>
              {history.length > 0 && (
                <nav
                  aria-label="Conversation question navigation"
                  className="mt-4 flex flex-wrap items-center justify-center gap-3"
                >
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    aria-label="Previous question"
                    disabled={currentQuestion <= 0}
                    onClick={() => {
                      setCurrentQuestion((index) => Math.max(0, index - 1));
                    }}
                  >
                    <ArrowLeft className="size-4" /> Previous
                  </Button>
                  <span className="rounded-full border border-border bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                    {currentQuestion + 1} of {history.length}
                  </span>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    aria-label="Next question"
                    disabled={currentQuestion >= history.length - 1}
                    onClick={() => {
                      setCurrentQuestion((index) => Math.min(history.length - 1, index + 1));
                    }}
                  >
                    Next <ArrowRight className="size-4" />
                  </Button>
                </nav>
              )}
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  ask(chatInput);
                }}
                className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-end"
              >
                <Textarea
                  value={chatInput}
                  onChange={(event) => {
                    setChatInput(event.target.value);
                  }}
                  rows={1}
                  aria-label="Ask a follow-up question"
                  placeholder="Ask a follow-up question…"
                  className="min-h-10 resize-y sm:flex-1"
                />
                <Button type="submit" className="sm:shrink-0">
                  Send <ArrowRight className="size-4" />
                </Button>
              </form>
            </section>
          </section>
        )}
      </section>
    </div>
  );
}
