import { createFileRoute, Navigate, useNavigate } from "@tanstack/react-router";
import { useMemo } from "react";
import { useMaturity } from "@/features/maturity/store";
import { sections, MAX_PER_SECTION, MAX_TOTAL } from "@/features/maturity/questions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip,
} from "recharts";
import { Printer, RotateCcw, ArrowLeft } from "lucide-react";
import logoColor from "@/assets/dynamox-logo.png.asset.json";

export const Route = createFileRoute("/resultado")({
  head: () => ({ meta: [{ title: "Resultado — Maturidade em Manutenção" }] }),
  component: Resultado,
});

function Resultado() {
  const { client, answers, reset } = useMaturity();
  const navigate = useNavigate();

  if (!client) return <Navigate to="/" />;

  const data = useMemo(
    () =>
      sections.map((s) => {
        const pts = s.questions.reduce((sum, q) => sum + (answers[q.id] ?? 0), 0);
        return { quesito: s.title, pontos: pts, max: MAX_PER_SECTION };
      }),
    [answers],
  );
  const total = data.reduce((s, d) => s + d.pontos, 0);
  const pctNum = (total / MAX_TOTAL) * 100;
  const pct = pctNum.toFixed(1);

  const grade =
    pctNum <= 20
      ? {
          label: "Inocência",
          color: "var(--destructive)",
          description:
            'Manutenção "quebra-conserta", onde os mantenedores estão acostumados com isto, acham que é normal, e não conhecem coisa melhor.',
          subtitle: "Manutenção Inexistente ou Reativa",
          caracteristicas: [
            "Atuação exclusivamente corretiva, sem planejamento.",
            "Altos custos devido a falhas inesperadas.",
            "Equipamentos operam até a falha, gerando paradas não programadas.",
            "Falta de controle sobre histórico de manutenção e falhas.",
            "Baixa confiabilidade dos ativos.",
          ],
          impacto: [
            "Elevado tempo de inatividade (downtime).",
            "Alta dependência de fornecedores e peças sobressalentes.",
            "Pressão sobre a equipe de manutenção para agir emergencialmente.",
          ],
        }
      : pctNum <= 40
      ? {
          label: "Consciência",
          color: "var(--destructive)",
          description:
            "Mantenedores sabem que não estão bem (tem consciência disto), sabem até como melhorar, mas não tomam providências para isto.",
          subtitle: "Manutenção Preventiva Inicial",
          caracteristicas: [
            "Implementação inicial de planos de manutenção preventiva.",
            "Registro de algumas informações sobre falhas e intervenções.",
            "Programação de atividades básicas como lubrificação e inspeção periódica.",
            "Redução parcial de falhas, mas ainda com intervenções corretivas frequentes.",
          ],
          impacto: [
            "Diminuição de falhas inesperadas, mas com custos operacionais ainda altos.",
            "Pouca análise de dados históricos para melhoria contínua.",
            "Falta de integração com outros setores da empresa.",
          ],
        }
      : pctNum <= 60
      ? {
          label: "Competência",
          color: "var(--warning)",
          description:
            "Já implantaram o básico e algumas ferramentas de melhoria da Manutenção, porém falta mais afinco e dedicação para seguir melhorando.",
          subtitle: "Manutenção Baseada em Confiabilidade",
          caracteristicas: [
            "Aplicação de técnicas preditivas como termografia, ultrassom e análise de vibração.",
            "Uso de um sistema informatizado de gestão da manutenção (CMMS).",
            "Implementação de análise de falhas para identificar causas raiz.",
            "Manutenção com alguma estrutura, com equipes capacitadas e indicadores de desempenho.",
          ],
          impacto: [
            "Redução de custos operacionais e aumento da disponibilidade dos ativos.",
            "Maior previsibilidade das intervenções, reduzindo impactos na produção.",
            "Uso de indicadores como MTBF e MTTR para decisões estratégicas.",
          ],
        }
      : pctNum <= 80
      ? {
          label: "Conhecimento",
          color: "var(--primary)",
          description:
            "Tem implantado ferramentas de melhoria, e estão aplicando as mesmas, com bons resultados no MTBF, MTTR e a Disponibilidade Operacional.",
          subtitle: "Manutenção Proativa e Estratégica",
          caracteristicas: [
            "Foco na eliminação das causas raiz das falhas.",
            "Uso de técnicas avançadas como RCM e TPM.",
            "Integração da manutenção com outros setores como produção, qualidade e suprimentos.",
            "Cultura organizacional voltada para a confiabilidade e eficiência operacional.",
          ],
          impacto: [
            "Redução drástica de falhas e custos de manutenção.",
            "Alto nível de disponibilidade e confiabilidade dos ativos.",
            "Equipes multidisciplinares atuando de forma integrada.",
          ],
        }
      : {
          label: "Excelência",
          color: "var(--success)",
          description:
            "Nível MCM (Manutenção Classe Mundial) e devem se preocupar em investir para se manter neste nível.",
          subtitle: "Manutenção Classe Mundial",
          caracteristicas: [
            "Manutenção integrada à estratégia corporativa.",
            "Uso de tecnologias como IoT, Machine Learning e Inteligência Artificial para manutenção preditiva avançada.",
            "Tomada de decisões baseada em dados e algoritmos preditivos.",
            "Manutenção como vantagem competitiva, otimizando a produtividade e reduzindo custos.",
            "Implementação de sustentabilidade e eficiência energética na gestão dos ativos.",
          ],
          impacto: [
            "Manutenção se torna um diferencial estratégico para a empresa.",
            "Redução máxima de custos com falhas e paradas não planejadas.",
            "Aumento da vida útil dos equipamentos.",
            "Melhor aproveitamento de recursos humanos e tecnológicos.",
          ],
        };

  const criterio =
    pctNum < 50
      ? { label: "Ruim", color: "var(--destructive)" }
      : pctNum < 70
      ? { label: "Regular", color: "var(--warning)" }
      : { label: "Bom", color: "var(--success)" };

  return (
    <main className="min-h-screen bg-background py-10 print:py-0">
      <div className="mx-auto max-w-5xl px-6 print:max-w-none">
        <div className="flex items-center justify-between mb-6 print:mb-3">
          <img src={logoColor.url} alt="Dynamox" className="h-14 md:h-20 w-auto" />
          <span className="text-xs uppercase tracking-widest text-muted-foreground">
            Relatório de Maturidade
          </span>
        </div>
        <div className="flex items-start justify-between mb-6 print:mb-4">
          <div>
            <p className="text-sm text-muted-foreground">Diagnóstico de Maturidade</p>
            <h1 className="text-3xl font-bold">{client.empresa}</h1>
            <p className="text-sm text-muted-foreground mt-1">
              {new Date(client.data).toLocaleDateString("pt-BR")}
            </p>
          </div>
          <div className="flex gap-2 print:hidden">
            <Button variant="ghost" onClick={() => navigate({ to: "/questionario" })} className="gap-2">
              <ArrowLeft className="h-4 w-4" /> Voltar
            </Button>
            <Button variant="outline" onClick={() => { reset(); navigate({ to: "/" }); }} className="gap-2">
              <RotateCcw className="h-4 w-4" /> Novo
            </Button>
            <Button onClick={() => window.print()} className="gap-2">
              <Printer className="h-4 w-4" /> Imprimir / PDF
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-6 print:mb-3 print:gap-2 print-avoid-break">
          <Card>
            <CardHeader className="pb-2 print:py-2"><CardTitle className="text-sm text-muted-foreground font-normal">Aproveitamento</CardTitle></CardHeader>
            <CardContent className="print:py-2"><p className="text-3xl print:text-xl font-bold">{pct}%</p></CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2 print:py-2"><CardTitle className="text-sm text-muted-foreground font-normal">Critério</CardTitle></CardHeader>
            <CardContent className="print:py-2"><p className="text-2xl print:text-lg font-bold" style={{ color: criterio.color }}>{criterio.label}</p></CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2 print:py-2"><CardTitle className="text-sm text-muted-foreground font-normal">Grau de Maturidade</CardTitle></CardHeader>
            <CardContent className="print:py-2"><p className="text-2xl print:text-lg font-bold" style={{ color: grade.color }}>{grade.label}</p></CardContent>
          </Card>
        </div>

        <Card className="mb-6 print-avoid-break">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <span>Diagnóstico de Maturidade</span>
              <span
                className="text-sm font-semibold px-2 py-0.5 rounded-md"
                style={{ background: "color-mix(in oklab, var(--primary) 12%, transparent)", color: grade.color }}
              >
                {grade.label} · {pct}%
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed text-foreground/90">{grade.description}</p>
            <div className="mt-5 grid md:grid-cols-2 gap-4">
              <div className="rounded-md border p-4">
                <h4 className="text-sm font-semibold mb-2">📌 {grade.subtitle} — Características</h4>
                <ul className="list-disc pl-5 space-y-1 text-sm text-foreground/90">
                  {grade.caracteristicas.map((c, i) => <li key={i}>{c}</li>)}
                </ul>
              </div>
              <div className="rounded-md border p-4">
                <h4 className="text-sm font-semibold mb-2">🔍 Impacto</h4>
                <ul className="list-disc pl-5 space-y-1 text-sm text-foreground/90">
                  {grade.impacto.map((c, i) => <li key={i}>{c}</li>)}
                </ul>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-5 gap-1 text-[10px] text-center text-muted-foreground">
              {[
                { l: "Inocência", r: "0–20" },
                { l: "Consciência", r: "21–40" },
                { l: "Competência", r: "41–60" },
                { l: "Conhecimento", r: "61–80" },
                { l: "Excelência", r: "81–100" },
              ].map((g) => {
                const active = g.l === grade.label;
                return (
                  <div
                    key={g.l}
                    className="rounded-md border px-1 py-1.5"
                    style={
                      active
                        ? { borderColor: grade.color, background: "color-mix(in oklab, var(--primary) 10%, transparent)", color: "var(--foreground)" }
                        : {}
                    }
                  >
                    <div className="font-semibold">{g.l}</div>
                    <div>{g.r}%</div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-5 gap-6 print:gap-3">
          <Card className="md:col-span-3 print-avoid-break">
            <CardHeader><CardTitle>Gráfico Radar</CardTitle></CardHeader>
            <CardContent>
              <div className="w-full h-[420px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={data} outerRadius="78%">
                    <PolarGrid stroke="var(--border)" />
                    <PolarAngleAxis
                      dataKey="quesito"
                      tick={{ fill: "var(--foreground)", fontSize: 11 }}
                    />
                    <PolarRadiusAxis angle={90} domain={[0, MAX_PER_SECTION]} tick={{ fontSize: 10 }} />
                    <Tooltip
                      contentStyle={{
                        background: "var(--popover)",
                        border: "1px solid var(--border)",
                        borderRadius: "8px",
                        boxShadow: "var(--shadow-card)",
                        color: "var(--popover-foreground)",
                        fontSize: "12px",
                      }}
                      labelStyle={{ fontWeight: 600, marginBottom: 4 }}
                      formatter={(value: number) => [
                        `${value} / ${MAX_PER_SECTION} pts (${((value / MAX_PER_SECTION) * 100).toFixed(0)}%)`,
                        "Pontuação",
                      ]}
                    />
                    <Radar
                      name="Pontos"
                      dataKey="pontos"
                      stroke="var(--primary)"
                      fill="var(--primary)"
                      fillOpacity={0.4}
                      dot={{ r: 5, fill: "var(--primary)", stroke: "white", strokeWidth: 2 }}
                      activeDot={{ r: 7 }}
                      isAnimationActive={false}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="md:col-span-2 print-avoid-break">
            <CardHeader><CardTitle>Pontuação por Quesito</CardTitle></CardHeader>
            <CardContent>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left text-muted-foreground">
                    <th className="py-2 font-medium">Quesito</th>
                    <th className="py-2 font-medium text-right">Pontos</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((d) => (
                    <tr key={d.quesito} className="border-b">
                      <td className="py-2.5">{d.quesito}</td>
                      <td className="py-2.5 text-right tabular-nums">
                        {((d.pontos / d.max) * 100).toFixed(1)}%
                      </td>
                    </tr>
                  ))}
                  <tr className="font-semibold">
                    <td className="py-3">TOTAL</td>
                    <td className="py-3 text-right tabular-nums text-primary">
                      {pct}%
                    </td>
                  </tr>
                </tbody>
              </table>
            </CardContent>
          </Card>
        </div>

      </div>
    </main>
  );
}
