import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useMaturity, ClientData } from "@/features/maturity/store";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Gauge, ArrowRight, Users, ClipboardList, ShieldCheck, Activity, Package, Settings2 } from "lucide-react";
import { toast } from "sonner";
import logoWhite from "@/assets/dynamox-logo-white.png.asset.json";
import logoColor from "@/assets/dynamox-logo.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Maturidade em Manutenção — Cadastro" },
      { name: "description", content: "Avaliação de maturidade em manutenção industrial." },
    ],
  }),
  component: Index,
});

const fields: { key: keyof ClientData; label: string; type?: string; placeholder?: string }[] = [
  { key: "empresa", label: "Nome da empresa", placeholder: "Nome da empresa..." },
  { key: "data", label: "Data", type: "date" },
];

const pillars = [
  {
    title: "Organização da manutenção",
    desc: "Deve definir claramente funções, responsabilidades, processos, indicadores e fluxos de comunicação da equipe, garantindo planejamento eficiente das atividades, priorização correta das demandas e integração entre manutenção, operação e engenharia.",
    icon: Users,
    bg: "color-mix(in oklab, var(--primary) 12%, transparent)",
    color: "var(--primary)",
  },
  {
    title: "Ordens de serviço da manutenção",
    desc: "Devem registrar de forma padronizada todas as atividades executadas, contendo informações como prioridade, equipamento, falha encontrada, materiais utilizados, tempo de execução e responsáveis, permitindo rastreabilidade, controle de custos, histórico dos ativos e apoio à tomada de decisão.",
    icon: ClipboardList,
    bg: "color-mix(in oklab, var(--accent) 25%, transparent)",
    color: "#9c6e2e",
  },
  {
    title: "Manutenção preventiva",
    desc: "Deve incluir planos periódicos de inspeção, lubrificação, ajustes e substituição programada de componentes, com foco em evitar falhas, aumentar a vida útil dos equipamentos e reduzir paradas não planejadas.",
    icon: ShieldCheck,
    bg: "color-mix(in oklab, #2d8a9e 15%, transparent)",
    color: "#2d8a9e",
  },
  {
    title: "Manutenção preditiva",
    desc: "Deve utilizar técnicas de monitoramento da condição dos ativos, como análise de vibração, temperatura, corrente e tensão, ultrassom e termografia, permitindo identificar falhas em estágio inicial, usando sistemas on line ou off line.",
    icon: Activity,
    bg: "color-mix(in oklab, #c44569 15%, transparent)",
    color: "#c44569",
  },
  {
    title: "Gestão de materiais",
    desc: "Deve garantir controle eficiente de estoque, cadastro padronizado de itens, definição de materiais críticos e planejamento de reposição, assegurando disponibilidade de peças e redução de custos com armazenagem e compras emergenciais.",
    icon: Package,
    bg: "color-mix(in oklab, #4a6741 15%, transparent)",
    color: "#4a6741",
  },
  {
    title: "Engenharia de confiabilidade",
    desc: "Deve atuar na análise de falhas, definição de estratégias de manutenção, estudos de criticidade e melhoria contínua dos ativos e integração com sistemas de monitoramento da condição dos ativos.",
    icon: Settings2,
    bg: "color-mix(in oklab, #574b90 15%, transparent)",
    color: "#574b90",
  },
];

function Index() {
  const { setClient } = useMaturity();
  const navigate = useNavigate();
  const [form, setForm] = useState<ClientData>({
    empresa: "", data: new Date().toISOString().slice(0, 10),
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ClientData, string>>>({});

  const handle = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Partial<Record<keyof ClientData, string>> = {};
    (Object.keys(form) as (keyof ClientData)[]).forEach((k) => {
      if (!form[k].trim()) errs[k] = "Obrigatório";
    });
    if (Object.keys(errs).length) {
      setErrors(errs);
      const missingLabels = fields
        .filter((f) => errs[f.key])
        .map((f) => f.label)
        .join(", ");
      toast.error("Preencha todos os campos antes de iniciar", {
        description: `Faltando: ${missingLabels}`,
      });
      const firstKey = fields.find((f) => errs[f.key])?.key;
      if (firstKey) {
        const el = document.getElementById(firstKey);
        el?.scrollIntoView({ behavior: "smooth", block: "center" });
        setTimeout(() => el?.focus(), 250);
      }
      return;
    }
    setErrors({});
    setClient(form);
    navigate({ to: "/questionario" });
  };

  return (
    <main className="min-h-screen bg-background">
      <div
        className="border-b"
        style={{ background: "var(--gradient-hero)" }}
      >
        <div className="mx-auto max-w-5xl px-6 py-16 text-primary-foreground">
          <div className="flex items-center justify-between gap-4 mb-6">
            <img src={logoWhite.url} alt="Dynamox" className="h-20 md:h-24 w-auto" />
            <div className="flex items-center gap-2 opacity-90">
              <Gauge className="h-5 w-5" />
              <span className="text-xs md:text-sm uppercase tracking-widest">Diagnóstico Industrial</span>
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Avaliação da maturidade do sistema de gestão da Manutenção.
          </h1>
          <p className="mt-4 max-w-2xl opacity-90">
            Avalie o seu sistema em 6 pilares com base no WCM e receba um diagnóstico visual com
            gráfico radar e identificação do seu nível de gestão.
          </p>
        </div>
      </div>

      {/* Cadastro — agora acima dos pilares */}
      <div className="mx-auto max-w-3xl px-6 py-12">
        <Card style={{ boxShadow: "var(--shadow-elegant)" }}>
          <CardHeader>
            <CardTitle>Cadastro</CardTitle>
            <CardDescription>Preencha os dados antes de iniciar a avaliação.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handle} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {fields.map((f) => (
                <div key={f.key} className="space-y-2">
                  <Label htmlFor={f.key}>{f.label}</Label>
                  <Input
                    id={f.key}
                    type={f.type ?? "text"}
                    placeholder={f.placeholder}
                    value={form[f.key]}
                    onChange={(e) => {
                      setForm({ ...form, [f.key]: e.target.value });
                      if (errors[f.key]) {
                        setErrors((prev) => ({ ...prev, [f.key]: undefined }));
                      }
                    }}
                    aria-invalid={!!errors[f.key]}
                    className={errors[f.key] ? "border-destructive focus-visible:ring-destructive" : ""}
                  />
                  {errors[f.key] && <p className="text-xs text-destructive">{errors[f.key]}</p>}
                </div>
              ))}
              <div className="md:col-span-2 flex justify-end pt-2">
                <Button type="submit" size="lg" className="gap-2">
                  Iniciar Questionário <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Seção dos 6 pilares */}
      <div className="mx-auto max-w-5xl px-6 pb-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">Os 6 pilares da avaliação</h2>
          <p className="mt-2 text-muted-foreground max-w-xl mx-auto">
            Conheça os critérios que compõem o diagnóstico de maturidade da sua manutenção.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((p) => (
            <Card
              key={p.title}
              className="border-border/50 hover:border-primary/40 transition-colors group"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div
                    className="p-3 rounded-xl shrink-0"
                    style={{
                      background: p.bg,
                      color: p.color,
                    }}
                  >
                    <p.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {p.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <footer className="border-t bg-muted/30">
        <div className="mx-auto max-w-5xl px-6 py-6 flex items-center justify-center gap-3 text-muted-foreground">
          <span className="text-xs">Powered by</span>
          <img src={logoColor.url} alt="Dynamox" className="h-12 w-auto" />
        </div>
      </footer>
    </main>
  );
}
