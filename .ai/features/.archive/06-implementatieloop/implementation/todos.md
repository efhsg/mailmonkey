# Todos: implementatieloop

Gezaghebbende checklist. `[x]` bewezen, `[ ]` open, `[!]` geblokkeerd.

## Fase 1: kerntest zonder venster

- [x] Commando draait de kerntest zonder venster: `docker compose run --build --rm core` →
      `5/5 core functions pass`, exit 0 (2026-12-11).
- [x] Opzettelijke breuk (data-zin uit prompts) → `FAIL core 4`, `4/5`, exit 1; breuk
      teruggezet, niet gecommit (AC-implloop5, eerste helft).
- [ ] Zelfde uitkomst als `/?core` in de browser van de desktop-app — open: geen browser in
      deze werkplek; de eigenaar draait `/?core` (of `/mock-test`) op de host.

## Fase 2: aansluiting in de repo

- [x] `.ai/loop.json`: controles, releasecommando, beschermde paden. Startcontrole van
      PromptManager (readiness, alleen lezen): "Loop contract" groen.
- [x] `.promptmanager/compose-setup.sh`: proefworktree → `.env` met naam en poort 8780,
      `docker compose config` geeft de naam, geen containers; herhaling houdt de poort.
- [x] `.promptmanager/acceptance-start.sh`: met de minimale omgeving van PromptManager exit 0,
      laatste regel `ACCEPTANCE_URL=http://<naam>.localhost:8780`, container healthy en poort
      gepubliceerd; pagina via hostnetwerk HTTP 200 met mock.
- [ ] De eigenaar opent de link in de eigen browser — open: menselijke stap.
- [x] `scripts/release.sh` in wegwerprepo met lokale origin: geslaagd met uitkomstregel
      (exit 0), herhaling exit 0, verschoven `main` exit 3, mislukte push exit 1 met `main`
      ongewijzigd en geen nieuw deploylog.
- [x] `scripts/check.sh` (syntax app en connector) groen; beide contractcontroles groen in de
      proefworktree.
- [x] Beschrijvingen: `project.md`, `mock-testing.md`, skill `mock-test`.

## Fase 3: inrichting in PromptManager

- [x] Fase 1 en 2 gepusht naar `origin/main` op 2026-12-11 (03bf5ec, akkoord eigenaar).
- [x] Projecttoelating: project 37 in `loop.projectIds` (PromptManager-config) — gezien als
      `[36, 37]` bij de startcontrole van 2026-12-11 (zie AC-implloop1).
- [x] Stackwissel Static → Compose: door de eigenaar gedaan, `project.stack` = compose (2026-12-11).
- [x] Ontwikkelaar: bestaande rol Developer (id 58), aangemaakt na de spec, dekt Build en
      Triage; geen tweede ontwikkelaarsrol.
- [x] Controlerende rol "Controleur" (id 59, Review en Acceptance): goedgekeurd en
      opgeslagen 2026-12-11; readback revisie en hash gelijk.
- [x] Vijf templates (Build, Review, Acceptance, Triage, Supervisor); E-mailexpert via
      rollabel bij Review — goedkeuring eigenaar per template.
      Build: aangemaakt 2026-12-11, id 331 (Developer 58, actief, alleen Workflow).
      Review: aangemaakt 2026-12-11, id 332 (Controleur 59, rollabel Review 128, actief, alleen Workflow).
      Acceptance: aangemaakt 2026-12-11, id 333 (Controleur 59, actief, alleen Workflow).
      Triage: aangemaakt 2026-12-11, id 334 (Developer 58, actief, alleen Workflow).
      Supervisor: aangemaakt 2026-12-11, id 335 (geen standaardrol, actief, alleen Workflow).
      Review krijgt Controleur 59 plus rollabel Review (128, hangt al aan E-mailexpert).
- [x] Loop-type "Implementation" (Workflow 15): vier stappen met Loop-rol en model via
      `workflow/save`; eigenaar markeerde Build als Loop-start en koos Supervisor 335.
- [ ] Supervisor-model als AIMM (Claude claude-opus-5-5, high): Workflow 15 heeft geen
      Supervisor-provider, dus de Loop valt terug op Codex (`LoopSupervisor::DEFAULT_PROVIDER`)
      met de Codex-instellingen van het project. Eigenaar zet het in de Workflow-editor.
- [x] AC-implloop1: startcontrole (readiness, keuzelogboek, Workflow 15) 2026-12-11 alle
      regels groen, ook "Project allowed" (`loop.projectIds` = [36, 37]).
- [ ] AC-implloop2: in de database Build/Triage → Developer 58, Review/Acceptance →
      Controleur 59, Review met rollabel 128 (E-mailexpert). Zichtbaar in de interface: niet
      aangetoond; de tekstweergave van de editpagina toont de gekozen optie niet.

## Acceptatie (eerste Loop, keuzelogboek)

- [ ] AC-implloop3, 4, 7–10 waargenomen; AC-implloop6 bij de eerste spec die de kerntest raakt.
