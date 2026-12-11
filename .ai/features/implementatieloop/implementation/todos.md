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

- [ ] Fase 1 en 2 gepusht naar `origin/main` (vraagt akkoord eigenaar).
- [ ] Projecttoelating: project 37 in `loop.projectIds` (PromptManager-config, nu `[36]`) —
      aparte taak in het PromptManager-project.
- [ ] Stackwissel Static → Compose in de projectinstellingen (eigenaar).
- [ ] Twee rollen: ontwikkelaar (Build, Triage), controlerende rol (Review, Acceptance) —
      goedkeuring eigenaar per rol.
- [ ] Vijf templates (Build, Review, Acceptance, Triage, Supervisor); E-mailexpert via
      rollabel bij Review — goedkeuring eigenaar per template.
- [ ] Loop-type "Implementation" met de vier stappen en Supervisor, modellen als AIMM.
- [ ] AC-implloop1 en 2: startcontrole groen, rollen zichtbaar.

## Acceptatie (eerste Loop, keuzelogboek)

- [ ] AC-implloop3, 4, 7–10 waargenomen; AC-implloop6 bij de eerste spec die de kerntest raakt.
