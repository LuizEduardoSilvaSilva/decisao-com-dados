<div align="center">

# Luiz Eduardo Silva e Silva
### Analista de Dados & BI · Power BI · Automação · Governança

`Transformo dados dispersos em decisão executiva — semana após semana.`

[![Power BI](https://img.shields.io/badge/Power_BI-Avançado-F2C811?style=for-the-badge&logo=powerbi&logoColor=black)](#)
[![SQL](https://img.shields.io/badge/SQL-Em_estudo-6B7280?style=for-the-badge&logo=postgresql&logoColor=white)](#)
[![DAX](https://img.shields.io/badge/DAX-Intermediário-FFCA28?style=for-the-badge)](#)
[![Excel](https://img.shields.io/badge/Excel-VBA_&_Macros-217346?style=for-the-badge&logo=microsoftexcel&logoColor=white)](#)
[![Python](https://img.shields.io/badge/Python-Básico-3776AB?style=for-the-badge&logo=python&logoColor=white)](#)
[![Governança](https://img.shields.io/badge/Governança-Qualidade_de_Dados-0F172A?style=for-the-badge)](#)

</div>

---

## 👋 Sobre

Analista de Dados & BI com **mais de uma década de experiência profissional**, aplicando dados em ambientes orientados a negócio. Construo dashboards, KPIs e processos de governança que reduzem ruído e aceleram decisões para CEOs, sócios e times multidisciplinares.

- 🎯 Foco em **decisão executiva** — não em vaidade visual
- 🧩 Modelagem dimensional, DAX, Power Query e automação de ponta a ponta
- 🔒 Documentação pública, dados privados (ver método abaixo)

---

## 🔐 Método: Documentação Pública, Dados Privados

> Todo case neste portfólio segue o mesmo princípio: **a entrega real do cliente fica sob NDA, mas o raciocínio analítico é aberto.**

O que você encontra em cada repositório:

| ✅ Público no GitHub | 🚫 Nunca exposto |
|---|---|
| README com contexto de negócio | Dados reais de clientes |
| Modelagem dimensional & ERDs | Nomes, CPFs, contratos |
| Medidas DAX e etapas de Power Query comentadas | Bases originais |
| Wireframes e prints anonimizados | Valores financeiros reais |
| Estrutura de KPIs e regras de negócio | Identificadores internos |

Resultado: você consegue **avaliar a engenharia analítica** sem que nenhum dado sigiloso saia da operação do cliente.

---

## 📊 Cases

### `01` — Relatório Executivo Semanal · 83 slides
**Cliente:** NRM Gestão em Carteira  
Consolidação de KPIs de vendas, captação, recebíveis, inadimplência e campanhas de cobrança para CEO e sócios de **4 empresas simultaneamente**.

| Métrica | Valor |
|---|---|
| Empresas atendidas | **4** |
| Slides executivos (eram 7 páginas) | **83** |
| Cadência | **Semanal** |

`Power BI` · `DAX` · `Power Query` · `VBA`  
📖 *Repositório documentado*

---

### `02` — Field Quality Analytics · Coca-Cola / Nielsen
**Cliente:** Nielsen Brasil  
Dashboards de monitoramento e KPIs de qualidade de auditoria em campo (PR/SC), com automação via macros para garantir integridade em escala regional.

| Escopo | Valor |
|---|---|
| Foco | **Qualidade de auditoria em campo** |
| Automação | **Macros VBA** |
| Cobertura | **2 estados** |

`Excel Avançado` · `VBA` · `KPIs` · `Governança`  
📖 *Repositório documentado*

---

### `03` — Painel Financeiro & Operacional · Conserta Smart
**Empresa própria:** Conserta Smart — Quatro Barras  
Dashboards de KPIs financeiros e operacionais com automações em Excel/VBA para gestão proprietária, focando rentabilidade e retrabalho.

| Escopo | Valor |
|---|---|
| Foco | **Rentabilidade e retrabalho** |
| Automação | **Macros VBA** |
| Ciclo | **1 ano completo** |

`Excel` · `VBA` · `Macros` · `Relatórios`  
📖 *Repositório documentado*

---

### `04` — Gestão Financeira de Carteira
**Cliente:** NRM Gestão em Carteira  
Suite de **6 páginas em Power BI** para acompanhamento de inadimplência, contratos vigentes, antecipações, vendas vs. cancelamentos e safras. Dados 100% fictícios, layout anonimizado por sigilo contratual.

| Métrica | Valor |
|---|---|
| Páginas analíticas | **6** |
| Frentes | **3** (atual, atraso, antecipação) |
| Dados | **Anonimizados** |

`Power BI` · `DAX` · `Power Query` · `Modelagem` · `Slicers`  
📖 *Repositório documentado*

#### 🖼️ Wireframes das páginas

<details>
<summary><b>Página 1 — Inadimplência</b></summary>

```text
┌───────────┬───────────┐
│   KPI     │    KPI    │
├───────────┴───────────┤
│        Tabela         │
├───────────────────────┤
│        Tabela         │
├───────────────────────┤
│        Tabela         │
├───────────────────────┤
│        Tabela         │
└───────────────────────┘
```
</details>

<details>
<summary><b>Página 2 — Current</b></summary>

```text
┌───────────┬───────────┐
│   KPI     │    KPI    │
├───────────┴───────────┤
│        Tabela         │
├───────────────────────┤
│        Tabela         │
├───────────────────────┤
│        Tabela         │
└───────────────────────┘
```
</details>

<details>
<summary><b>Página 3 — Antecipação</b></summary>

```text
┌───────────┬───────────┐
│   KPI     │    KPI    │
├───────────┴───────────┤
│        Tabela         │
├───────────────────────┤
│        Tabela         │
├───────────────────────┤
│        Tabela         │
└───────────────────────┘
```
</details>

<details>
<summary><b>Página 4 — Todos os Contratos</b></summary>

```text
┌───────────┬───────────┐
│   KPI     │    KPI    │
├───────────┼───────────┤
│   Donut   │  Tabela   │
├───────────┴───────────┤
│        Tabela         │
├───────────────────────┤
│       Filtros         │
└───────────────────────┘
```
</details>

<details>
<summary><b>Página 5 — Inadimplentes +30 dias</b></summary>

```text
┌───────────┬───────────┐
│  Tabela   │  Tabela   │
├───────────┼───────────┤
│  Tabela   │  Tabela   │
├───────────┼───────────┤
│  Barras   │ Barras    │
│           │ Agrupadas │
└───────────┴───────────┘
```
</details>

<details>
<summary><b>Página 6 — Vendas x Cancelamentos</b></summary>

```text
┌──────────────────────────┐
│   Colunas Agrupadas      │
├──────────────────────────┤
│   Colunas Agrupadas      │
├──────────────────────────┤
│   Colunas Agrupadas      │
└──────────────────────────┘
```
</details>

---

## 🛠️ Stack Completa

| Categoria | Ferramentas |
|---|---|
| 📊 **Visualização & BI** | Power BI (Avançado), Dashboards Executivos, DAX, Excel Avançado, Google Sheets |
| 🗄️ **Dados & Modelagem** | Power Query, ETL, Modelagem Dimensional, KPIs & Métricas, SQL (em estudo) |
| 🛡️ **Governança & Qualidade** | Qualidade de Dados, Documentação de Processos, Regras de Negócio |
| ⚙️ **Automação & Linguagens** | VBA / Macros, Python (Básico), DAX Intermediário, Power Automate |
| 🧰 **Ferramentas** | Microsoft 365, CVCRM, ASC, TimeShare Explorer |
| 🌐 **Idiomas** | Inglês (Intermediário), Espanhol (Básico), Francês (Básico) |

---

## 📫 Contato

- 💼 [LinkedIn](https://www.linkedin.com/in/luizsilvaesilva/)
- 🐙 [GitHub](https://github.com/LuizEduardoSilvaSilva)
- 📧 Disponível para projetos de BI, dashboards executivos e consultoria em governança de dados

<div align="center">

---

<sub>Portfólio: <a href="https://decisaocomdados.com.br">decisaocomdados.com.br</a> · Todos os cases seguem o método <b>Documentação Pública, Dados Privados</b></sub>

</div>
