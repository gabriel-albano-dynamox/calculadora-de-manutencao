import { createFileRoute, useNavigate, Navigate } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import { useMaturity } from "@/features/maturity/store";
import { sections, MAX_PER_SECTION } from "@/features/maturity/questions";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { ArrowLeft, ArrowRight, CheckCircle2, AlertCircle, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import logoColor from "@/assets/dynamox-logo.png.asset.json";

export const Route = createFileRoute("/questionario")({
  head: () => ({ meta: [{ title: "Questionário — Maturidade em Manutenção" }] }),
  component: Questionario,
});

function Questionario() {
  const { client, answers, setAnswer, clearAnswer, reset } = useMaturity();
  const navigate = useNavigate();
  const [idx, setIdx] = useState(0);
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    // fallback: garantir topo da página
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [idx]);

  if (!client) return <Navigate to="/" />;

  const section = sections[idx];
  const unanswered = section.questions.filter((q) => answers[q.id] === undefined);
  const sectionAnswered = unanswered.length === 0;
  const sectionScore = section.questions.reduce((s, q) => s + (answers[q.id] ?? 0), 0);
  const progress = ((idx + (sectionAnswered ? 1 : 0)) / sections.length) * 100;

  const next = () => {
    if (!sectionAnswered) {
      toast.error(
        `Há ${unanswered.length} ${unanswered.length === 1 ? "questão em aberto" : "questões em aberto"}`,
        {
          description: `Responda ${unanswered.length === 1 ? "a pergunta" : "as perguntas"} ${unanswered
            .map((q) => section.questions.indexOf(q) + 1)
            .join(", ")} antes de avançar.`,
        },
      );
      const firstId = unanswered[0].id;
      const el = document.getElementById(`q-${firstId}`);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (idx < sections.length - 1) {
      setIdx(idx + 1);
    } else {
      navigate({ to: "/resultado" });
    }
  };

  return (
    <main className="min-h-screen bg-background py-10">
      <div ref={topRef} className="mx-auto max-w-3xl px-6">
        <div className="flex items-center justify-between mb-6">
          <img src={logoColor.url} alt="Dynamox" className="h-14 w-auto" />
          <span className="text-xs uppercase tracking-widest text-muted-foreground">
            Maturidade em Manutenção
          </span>
        </div>
        <div className="mb-6">
          <p className="text-sm text-muted-foreground">{client.empresa}</p>
          <div className="flex items-center justify-between mt-1">
            <h2 className="text-sm font-medium text-muted-foreground">
              Seção {idx + 1} de {sections.length}
            </h2>
            <span className="text-sm font-medium text-primary">
              {sectionScore} / {MAX_PER_SECTION} pts
            </span>
          </div>
          <Progress value={progress} className="mt-2 h-2" />
        </div>

        <Card style={{ boxShadow: "var(--shadow-card)" }}>
          <CardHeader>
            <CardTitle className="text-2xl">{section.title}</CardTitle>
            <CardDescription>
              Selecione a alternativa que melhor descreve a realidade atual.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            {section.questions.map((q, qi) => (
              <div
                key={q.id}
                id={`q-${q.id}`}
                className="space-y-3 pb-6 border-b last:border-0 last:pb-0 scroll-mt-24"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="font-medium flex-1">
                    <span className="text-primary mr-2">{qi + 1}.</span>
                    {q.text}
                  </p>
                  {answers[q.id] !== undefined && (
                    <span className="text-[11px] text-muted-foreground italic shrink-0 mt-1">
                      duplo-clique p/ limpar
                    </span>
                  )}
                </div>
                <RadioGroup
                  value={
                    answers[q.id] !== undefined
                      ? q.options.find((o) => o.points === answers[q.id])?.letter
                      : undefined
                  }
                  onValueChange={(letter) => {
                    const opt = q.options.find((o) => o.letter === letter);
                    if (opt) setAnswer(q.id, opt.points);
                  }}
                  className="space-y-2"
                >
                  {q.options.map((o) => (
                    <Label
                      key={o.letter}
                      htmlFor={`${q.id}-${o.letter}`}
                      onDoubleClick={(e) => {
                        const isSelected =
                          answers[q.id] !== undefined &&
                          q.options.find((opt) => opt.points === answers[q.id])?.letter === o.letter;
                        if (isSelected) {
                          e.preventDefault();
                          clearAnswer(q.id);
                        }
                      }}
                      className="flex items-start gap-3 rounded-md border border-border p-3 cursor-pointer hover:bg-secondary/60 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5"
                    >
                      <RadioGroupItem id={`${q.id}-${o.letter}`} value={o.letter} className="mt-0.5" />
                      <div className="flex-1">
                        <div className="flex justify-between gap-3">
                          <span className="font-medium">
                            {o.letter}) {o.label}
                          </span>
                        </div>
                      </div>
                    </Label>
                  ))}
                </RadioGroup>
              </div>
            ))}
            {!sectionAnswered && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground bg-warning/10 border border-warning/30 rounded-md p-3">
                <AlertCircle className="h-4 w-4 text-warning shrink-0" />
                <span>
                  {unanswered.length} {unanswered.length === 1 ? "questão em aberto" : "questões em aberto"} nesta seção.
                </span>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="flex justify-between items-center mt-6 gap-2">
          <Button
            variant="outline"
            onClick={() => idx > 0 && setIdx(idx - 1)}
            disabled={idx === 0}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" /> Anterior
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              if (confirm("Reiniciar a sessão? Todas as respostas serão apagadas.")) {
                reset();
                navigate({ to: "/" });
              }
            }}
            className="gap-2"
          >
            <RotateCcw className="h-4 w-4" /> Reiniciar sessão
          </Button>
          <Button onClick={next} className="gap-2">
            {idx === sections.length - 1 ? (
              <>Ver Resultado <CheckCircle2 className="h-4 w-4" /></>
            ) : (
              <>Próxima Seção <ArrowRight className="h-4 w-4" /></>
            )}
          </Button>
        </div>
      </div>
    </main>
  );
}
