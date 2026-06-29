export type Option = { letter: string; label: string; points: number };
export type Question = { id: string; text: string; options: Option[] };
export type Section = { id: string; title: string; questions: Question[] };

// 5 seções × 3 perguntas × 4 pts = 60 pts no total. Máx por seção: 12 pts.

export const sections: Section[] = [
  {
    id: "organizacao",
    title: "Organização da Manutenção",
    questions: [
      {
        id: "org_1",
        text: "Organograma, descrição de cargos e responsabilidades",
        options: [
          { letter: "A", label: "Atual e completo", points: 4 },
          { letter: "B", label: "Não revisado há mais de um ano", points: 3 },
          { letter: "C", label: "Não atual e incompleto", points: 2 },
          { letter: "D", label: "Nenhum", points: 0 },
        ],
      },
      {
        id: "org_2",
        text: "Oficina estruturada e layout otimizado",
        options: [
          { letter: "A", label: "Perfeito", points: 4 },
          { letter: "B", label: "Bom (alguma melhoria possível)", points: 3 },
          { letter: "C", label: "Justo (necessário melhoria significativa)", points: 2 },
          { letter: "D", label: "Insatisfatório (grande melhoria necessária)", points: 1 },
          { letter: "E", label: "Inadequado ou inexistente", points: 0 },
        ],
      },
      {
        id: "org_3",
        text: "Pessoas: treinadas e engajadas",
        options: [
          { letter: "A", label: "Excelente, qualificação em mão de obra em todos os níveis", points: 4 },
          { letter: "B", label: "Ritmo de trabalho estável, operação profissional", points: 3 },
          { letter: "C", label: "Ritmo médio de trabalho, apenas algumas queixas", points: 2 },
          { letter: "D", label: "Apenas ocasionais esforços, atrasos frequentes no trabalho, muitas reclamações", points: 1 },
          { letter: "E", label: "Discordâncias constantes", points: 0 },
        ],
      },
    ],
  },
  {
    id: "os",
    title: "Ordens de Serviço da Manutenção",
    questions: [
      {
        id: "os_1",
        text: "Controle e rastreabilidade da OS",
        options: [
          { letter: "A", label: "Atende 95% ou mais dos quesitos", points: 4 },
          { letter: "B", label: "Entre 75% e 94%", points: 3 },
          { letter: "C", label: "Entre 50% e 74%", points: 2 },
          { letter: "D", label: "Entre 25% e 49%", points: 1 },
          { letter: "E", label: "Abaixo de 25%", points: 0 },
        ],
      },
      {
        id: "os_2",
        text: "Qualidade do PCM: porcentagem de tarefas executadas através de OS",
        options: [
          { letter: "A", label: "Atende 95% ou mais", points: 4 },
          { letter: "B", label: "De 75% a 94%", points: 3 },
          { letter: "C", label: "De 50% a 74%", points: 2 },
          { letter: "D", label: "De 25% a 49%", points: 1 },
          { letter: "E", label: "Menos de 25%", points: 0 },
        ],
      },
      {
        id: "os_3",
        text: "Execução e Registro da Manutenção (Tecnologia e Produtividade)",
        options: [
          { letter: "A", label: "Uso de sistemas eletrônicos integrados em ERP", points: 4 },
          { letter: "B", label: "Uso de sistemas eletrônicos não integrados mas via mobile", points: 3 },
          { letter: "C", label: "Uso de sistemas com digitação", points: 2 },
          { letter: "D", label: "Uso de papel", points: 1 },
        ],
      },
    ],
  },
  {
    id: "preventiva",
    title: "Manutenção Preventiva",
    questions: [
      {
        id: "pv_1",
        text: "Abrangência da PM (1 ponto para cada item atendido: listas de lubrificação, inspeção detalhada, pessoal qualificado para o programa MP, diagnósticos preditivos)",
        options: [
          { letter: "A", label: "Atende os 4 itens", points: 4 },
          { letter: "B", label: "Atende 3 itens", points: 3 },
          { letter: "C", label: "Atende 2 itens", points: 2 },
          { letter: "D", label: "Atende 1 item", points: 1 },
          { letter: "E", label: "Não atende nenhum", points: 0 },
        ],
      },
      {
        id: "pv_2",
        text: "Efetividade, Cumprimento e Confiabilidade da Execução da PM",
        options: [
          { letter: "A", label: "90% ou mais", points: 4 },
          { letter: "B", label: "De 75 a 89%", points: 3 },
          { letter: "C", label: "De 60 a 74%", points: 2 },
          { letter: "D", label: "De 40 a 59%", points: 1 },
          { letter: "E", label: "Menos de 40%", points: 0 },
        ],
      },
      {
        id: "pv_3",
        text: "Registro das rotas de inspeção",
        options: [
          { letter: "A", label: "Sistema mobile com registro de foto e vídeo", points: 4 },
          { letter: "B", label: "Sistema mobile apenas com check list", points: 3 },
          { letter: "C", label: "Check list em papel", points: 2 },
          { letter: "D", label: "Não há rotas organizadas de inspeção", points: 0 },
        ],
      },
    ],
  },
  {
    id: "materiais",
    title: "Gestão de Materiais",
    questions: [
      {
        id: "mt_1",
        text: "Disponibilidade, Acuracidade e Confiabilidade do Estoque",
        options: [
          { letter: "A", label: "Atende 95% ou mais", points: 4 },
          { letter: "B", label: "De 80 a 94%", points: 3 },
          { letter: "C", label: "De 70% a 79%", points: 2 },
          { letter: "D", label: "De 50% a 69%", points: 1 },
          { letter: "E", label: "Menos de 50%", points: 0 },
        ],
      },
      {
        id: "mt_2",
        text: "Controle, Rastreabilidade e Integração dos Materiais",
        options: [
          { letter: "A", label: "Atende 90% ou mais", points: 4 },
          { letter: "B", label: "De 75% a 89%", points: 3 },
          { letter: "C", label: "De 60% a 74%", points: 2 },
          { letter: "D", label: "De 40% a 59%", points: 1 },
          { letter: "E", label: "Menos de 40%", points: 0 },
        ],
      },
      {
        id: "mt_3",
        text: "Organização Física e Estrutura do Almoxarifado de Manutenção",
        options: [
          { letter: "A", label: "Ótimo", points: 4 },
          { letter: "B", label: "Bom", points: 3 },
          { letter: "C", label: "Regular", points: 2 },
          { letter: "D", label: "Deficiente, mas em evolução", points: 1 },
          { letter: "E", label: "Ruim", points: 0 },
        ],
      },
    ],
  },
  {
    id: "preditiva",
    title: "Manutenção Preditiva",
    questions: [
      {
        id: "pd_1",
        text: "Tecnologias e métodos de manutenção preditiva",
        options: [
          { letter: "A", label: "Técnicas completas em 100% dos ativos críticos", points: 4 },
          { letter: "B", label: "Técnicas parciais em 100% dos ativos críticos", points: 3 },
          { letter: "C", label: "Apenas vibração e temperatura de 100% dos ativos críticos", points: 2 },
          { letter: "D", label: "Técnicas parciais em parte dos ativos críticos", points: 1 },
          { letter: "E", label: "Ações iniciais em fase de PoC", points: 0 },
        ],
      },
      {
        id: "pd_2",
        text: "Integração, Automação e Geração de Ações",
        options: [
          { letter: "A", label: "Sistema totalmente integrado CMMS de forma automática", points: 4 },
          { letter: "B", label: "Necessário transcrever para o CMMS", points: 3 },
          { letter: "C", label: "Programa de preditiva isolado do CMMS", points: 2 },
          { letter: "D", label: "Programa de preditiva em fase de implantação", points: 1 },
          { letter: "E", label: "Não há programa de preditiva estruturado", points: 0 },
        ],
      },
      {
        id: "pd_3",
        text: "Equipe e execução do Programa Preditivo",
        options: [
          { letter: "A", label: "Equipe dedicada e integrada ao programa semanal de forma automática", points: 4 },
          { letter: "B", label: "Equipe dedicada e integrada ao programa semanal, mas precisa gerar à parte", points: 3 },
          { letter: "C", label: "Equipe deslocada por evento sem integração ao programa semanal", points: 2 },
          { letter: "D", label: "Programa preditivo tratado eventualmente, reativo", points: 1 },
          { letter: "E", label: "Sem programa preditivo definido", points: 0 },
        ],
      },
    ],
  },
  {
    id: "confiabilidade",
    title: "Engenharia de Confiabilidade",
    questions: [
      {
        id: "cf_1",
        text: "Cultura e governança da confiabilidade",
        options: [
          { letter: "A", label: "Sim, existe cultura, processo de governança e auditorias", points: 4 },
          { letter: "B", label: "Existe estrutura dedicada a RCM mas isolada da estratégia organizacional", points: 3 },
          { letter: "C", label: "Existem ações eventuais na aplicação dos conceitos PAS 55 e RCM", points: 2 },
          { letter: "D", label: "Existe um plano de se implantar a cultura de confiabilidade", points: 1 },
          { letter: "E", label: "Não é aplicada", points: 0 },
        ],
      },
      {
        id: "cf_2",
        text: "Qualidade dos Dados, Histórico e Análise de Falhas",
        options: [
          { letter: "A", label: "Dados confiáveis com origem digital e usados para análise", points: 4 },
          { letter: "B", label: "Dados colhidos em sistemas dedicados, não integrados", points: 3 },
          { letter: "C", label: "Dados confiáveis mas usados de forma eventual para análise, sem critério de governança", points: 2 },
          { letter: "D", label: "Análise de falhas com base em inspeção e corretiva", points: 1 },
          { letter: "E", label: "Não há prática", points: 0 },
        ],
      },
      {
        id: "cf_3",
        text: "Metodologias, Processos e Tecnologias de Confiabilidade",
        options: [
          { letter: "A", label: "Possui sistema digital de monitoramento de ativos com uso em confiabilidade", points: 4 },
          { letter: "B", label: "Usa sistema off line para monitoramento de ativos e uso em confiabilidade", points: 3 },
          { letter: "C", label: "Usa algum sistema de monitoramento mas analisado de forma isolada", points: 2 },
          { letter: "D", label: "Usa apenas inspeção sensitiva e monitoramento off line apenas para casos especiais", points: 1 },
          { letter: "E", label: "Não há uso de IoT ou IA", points: 0 },
        ],
      },
    ],
  },
];

export const MAX_PER_SECTION = 12;
export const MAX_TOTAL = 72;