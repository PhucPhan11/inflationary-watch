# Graph Report - inflationary-watch  (2026-12-18)

## Corpus Check
- Corpus is ~4,521 words - fits in a single context window. You may not need a graph.

## Summary
- 157 nodes · 279 edges · 8 communities (7 shown, 1 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 16 edges (avg confidence: 0.85)
- Token cost: 52,500 input · 0 output

## Community Hubs (Navigation)
- Package Dependencies
- App UI Components
- Project Docs & Concepts
- i18n & Formatting
- Chart & Axis Ticks
- TypeScript Config
- IMF Data Updater
- npm Scripts

## God Nodes (most connected - your core abstractions)
1. `useLanguage()` - 14 edges
2. `compilerOptions` - 14 edges
3. `App()` - 10 edges
4. `InflationChart()` - 9 edges
5. `Data Pipeline (scripts/update-data.mjs)` - 7 edges
6. `scripts` - 6 edges
7. `react` - 6 edges
8. `LatestRate()` - 6 edges
9. `series.ts (views, RANGES, DECIMALS, visiblePoints)` - 6 edges
10. `Header()` - 5 edges

## Surprising Connections (you probably didn't know these)
- `Data Pipeline (scripts/update-data.mjs)` --references--> `IMF Consumer Price Index`  [INFERRED]
  CLAUDE.md → README.md
- `Data Pipeline (scripts/update-data.mjs)` --references--> `IMF World Economic Outlook`  [INFERRED]
  CLAUDE.md → README.md
- `Drop IMF Forecast Years` --rationale_for--> `Data Pipeline (scripts/update-data.mjs)`  [INFERRED]
  README.md → CLAUDE.md
- `Monthly View (YoY change, since Dec 2002)` --conceptually_related_to--> `series.ts (views, RANGES, DECIMALS, visiblePoints)`  [INFERRED]
  README.md → CLAUDE.md
- `Yearly View (yearly average change, since 1980)` --conceptually_related_to--> `series.ts (views, RANGES, DECIMALS, visiblePoints)`  [INFERRED]
  README.md → CLAUDE.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **IMF Data Refresh Flow** — readme_imf_consumer_price_index, readme_imf_world_economic_outlook, claude_data_pipeline, claude_all_or_nothing_write, readme_forecast_dropping, claude_inflation_json [INFERRED 0.85]
- **Pure Logic in src/lib Tested by lib.test.ts** — claude_series_logic, claude_axis_ticks, claude_create_format, claude_lib_tests [EXTRACTED 1.00]
- **Bilingual i18n System** — claude_messages_type, claude_language_context, claude_create_format, index_noscript_fallback [INFERRED 0.75]

## Communities (8 total, 1 thin omitted)

### Community 0 - "Package Dependencies"
Cohesion: 0.09
Nodes (28): dependencies, react@^19.3.1, react-dom@^19.3.1, react-is@^19.3.1, recharts@^3.11.3, devDependencies, @types/react@^19.3.4, @types/react-dom@^19.3.0 (+20 more)

### Community 1 - "App UI Components"
Cohesion: 0.15
Nodes (21): App(), data, About(), Header(), Props, InflationTable(), LatestRate(), Option (+13 more)

### Community 2 - "Project Docs & Concepts"
Cohesion: 0.09
Nodes (21): Add a Time Range Recipe, App.tsx State (view + per-view range), axis.ts (rateTicks, timeTicks), format.ts createFormat(language), src/data/inflation.json (generated data), LanguageContext / useLanguage(), lib.test.ts (Vitest), Series Data Shape ([period, rate][]) (+13 more)

### Community 3 - "i18n & Formatting"
Cohesion: 0.20
Nodes (13): LANGUAGES, en, Messages, initialLanguage(), LanguageContext, LanguageProvider(), LanguageState, MESSAGES (+5 more)

### Community 4 - "Chart & Axis Ticks"
Cohesion: 0.20
Nodes (14): AXIS_LINE, AXIS_TEXT, InflationChart(), onKeyDown(), PointLabel(), PointLabelProps, TimeAxis(), labelsMonths() (+6 more)

### Community 5 - "TypeScript Config"
Cohesion: 0.12
Nodes (15): compilerOptions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch, noUnusedLocals (+7 more)

### Community 7 - "npm Scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, refresh, test, update-data

## Knowledge Gaps
- **5 isolated node(s):** `axis.ts (rateTicks, timeTicks)`, `Theme CSS Variables (styles.css)`, `IntelliJ/WebStorm Run Configs (.run/)`, `#root Mount Point`, `Bilingual noscript Fallback`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 50 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `Package Dependencies` to `App UI Components`, `i18n & Formatting`, `Chart & Axis Ticks`?**
  _High betweenness centrality (0.125) - this node is a cross-community bridge._
- **What connects `axis.ts (rateTicks, timeTicks)`, `Theme CSS Variables (styles.css)`, `IntelliJ/WebStorm Run Configs (.run/)` to the rest of the system?**
  _5 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Package Dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.0907258064516129 - nodes in this community are weakly interconnected._
- **Why does `scripts` connect `npm Scripts` to `Package Dependencies`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Should `App UI Components` be split into smaller, more focused modules?**
  _Cohesion score 0.14942528735632185 - nodes in this community are weakly interconnected._
- **Should `Project Docs & Concepts` be split into smaller, more focused modules?**
  _Cohesion score 0.08866995073891626 - nodes in this community are weakly interconnected._
- **Should `TypeScript Config` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._