import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";

const PROJECTS = [
  {
    id: "nrm",
    client: "NRM",
    title: "Relatório Executivo Semanal",
    stack: ["Power BI", "DAX", "Power Query", "VBA"],
    impact: "83 slides executivos (eram 7 páginas), 4 empresas, cadência semanal",
    github: "https://github.com/LuizEduardoSilvaSilva",
  },
  {
    id: "nielsen",
    client: "Nielsen",
    title: "Field Quality Analytics",
    stack: ["Excel Avançado", "VBA", "KPIs"],
    impact: "Monitoramento da qualidade de auditoria em campo em PR/SC, com automação em VBA",
    github: "https://github.com/LuizEduardoSilvaSilva",
  },
  {
    id: "conserta-smart",
    client: "Conserta Smart",
    title: "Painel Financeiro & Operacional",
    stack: ["Excel", "VBA", "Macros"],
    impact: "Controles de rentabilidade e retrabalho acompanhados ao longo de um ano de operação",
    github: "https://github.com/LuizEduardoSilvaSilva",
  },
  {
    id: "gestao-financeira",
    client: "NRM",
    title: "Gestão Financeira de Carteira",
    stack: ["Power BI", "DAX", "Modelagem dimensional"],
    impact: "6 páginas analíticas de inadimplência, antecipação e vendas",
    github: "https://github.com/LuizEduardoSilvaSilva",
  },
];

export default defineTool({
  name: "list_projects",
  title: "Listar cases de projetos",
  description:
    "Lista os cases de projetos do portfólio com cliente, stack, impacto e link do GitHub. Aceita filtro opcional por id.",
  inputSchema: {
    id: z.string().optional().describe("ID do projeto (ex.: nrm, nielsen, conserta-smart, gestao-financeira)."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ id }) => {
    const items = id ? PROJECTS.filter((p) => p.id === id) : PROJECTS;
    return {
      content: [{ type: "text", text: JSON.stringify(items, null, 2) }],
      structuredContent: { projects: items },
    };
  },
});
