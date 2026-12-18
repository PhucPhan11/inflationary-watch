# Graph Report - inflationary-watch  (2026-12-18)

## Corpus Check
- 26 files · ~6,699 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: .xml 5, (none) 2, .css 1)

## Summary
- 172 nodes · 324 edges · 8 communities (7 shown, 1 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 16 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `65e197bb`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Package Dependencies
- App UI Components
- Project Docs & Concepts
- i18n & Formatting
- InflationChart.tsx
- TypeScript Config
- IMF Data Updater
- series.ts

## God Nodes (most connected - your core abstractions)
1. `useLanguage()` - 17 edges
2. `compilerOptions` - 14 edges
3. `App()` - 11 edges
4. `InflationChart()` - 9 edges
5. `PurchasingPower()` - 8 edges
6. `TimeAxis()` - 7 edges
7. `EquivalentChart()` - 7 edges
8. `react` - 7 edges
9. `Data Pipeline (scripts/update-data.mjs)` - 7 edges
10. `LatestRate()` - 6 edges

## Surprising Connections (you probably didn't know these)
- `Monthly View (YoY change, since Dec 2002)` --conceptually_related_to--> `series.ts (views, RANGES, DECIMALS, visiblePoints)`  [INFERRED]
  README.md → CLAUDE.md
- `Yearly View (yearly average change, since 1980)` --conceptually_related_to--> `series.ts (views, RANGES, DECIMALS, visiblePoints)`  [INFERRED]
  README.md → CLAUDE.md
- `Data Pipeline (scripts/update-data.mjs)` --references--> `IMF Consumer Price Index`  [INFERRED]
  CLAUDE.md → README.md
- `Data Pipeline (scripts/update-data.mjs)` --references--> `IMF World Economic Outlook`  [INFERRED]
  CLAUDE.md → README.md
- `Drop IMF Forecast Years` --rationale_for--> `Data Pipeline (scripts/update-data.mjs)`  [INFERRED]
  README.md → CLAUDE.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Pure Logic in src/lib Tested by lib.test.ts** — claude_series_logic, claude_axis_ticks, claude_create_format, claude_lib_tests [EXTRACTED 1.00]
- **Bilingual i18n System** — claude_messages_type, claude_language_context, claude_create_format, index_noscript_fallback [INFERRED 0.75]
- **IMF Data Refresh Flow** — readme_imf_consumer_price_index, readme_imf_world_economic_outlook, claude_data_pipeline, claude_all_or_nothing_write, readme_forecast_dropping, claude_inflation_json [INFERRED 0.85]

## Communities (8 total, 1 thin omitted)

### Community 0 - "Package Dependencies"
Cohesion: 0.08
Nodes (32): dependencies, react@^19.3.1, react-dom@^19.3.1, react-is@^19.3.1, devDependencies, @types/react@^19.3.4, @types/react-dom@^19.3.0, typescript@^7.0.2 (+24 more)

### Community 1 - "App UI Components"
Cohesion: 0.17
Nodes (14): App(), data, About(), Header(), InflationChart(), InflationTable(), LatestRate(), PurchasingPower() (+6 more)

### Community 2 - "Project Docs & Concepts"
Cohesion: 0.09
Nodes (22): Add a Time Range Recipe, App.tsx State (view + per-view range), axis.ts (rateTicks, timeTicks), graphify, format.ts createFormat(language), src/data/inflation.json (generated data), LanguageContext / useLanguage(), lib.test.ts (Vitest) (+14 more)

### Community 3 - "i18n & Formatting"
Cohesion: 0.22
Nodes (12): LANGUAGES, en, Messages, initialLanguage(), LanguageContext, LanguageProvider(), LanguageState, MESSAGES (+4 more)

### Community 4 - "InflationChart.tsx"
Cohesion: 0.15
Nodes (20): recharts@^3.11.3, recharts, AXIS_LINE, AXIS_TEXT, PointLabel(), PointLabelProps, Props, RIGHT_MARGIN (+12 more)

### Community 5 - "TypeScript Config"
Cohesion: 0.12
Nodes (15): compilerOptions, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch, noUnusedLocals (+7 more)

### Community 7 - "series.ts"
Cohesion: 0.15
Nodes (14): onKeyDown(), months(), years(), Equivalent, equivalentSeries(), Estimate, latestEstimate(), DEFAULT_RANGE (+6 more)

## Knowledge Gaps
- **5 isolated node(s):** `Bilingual noscript Fallback`, `#root Mount Point`, `axis.ts (rateTicks, timeTicks)`, `Theme CSS Variables (styles.css)`, `IntelliJ/WebStorm Run Configs (.run/)`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 55 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `Package Dependencies` to `App UI Components`, `i18n & Formatting`, `InflationChart.tsx`?**
  _High betweenness centrality (0.119) - this node is a cross-community bridge._
- **What connects `Bilingual noscript Fallback`, `#root Mount Point`, `axis.ts (rateTicks, timeTicks)` to the rest of the system?**
  _5 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Package Dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.08021390374331551 - nodes in this community are weakly interconnected._
- **Why does `recharts` connect `InflationChart.tsx` to `Package Dependencies`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Should `Project Docs & Concepts` be split into smaller, more focused modules?**
  _Cohesion score 0.08505747126436781 - nodes in this community are weakly interconnected._
- **Should `TypeScript Config` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._