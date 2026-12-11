# Bouwplan: implementatieloop

Hoort bij `spec.md` in deze map. De spec zegt wat en waarom; dit plan zegt in welke volgorde en
waar de bouwer op moet letten. Bij verschil is de spec leidend.

De bouw gaat zonder Loop, in drie fasen. Elke fase eindigt met een controle en een eigen commit.
Fase 1 is het go/no-go-moment: lukt het bewijs niet, dan stopt de bouw en beslist de eigenaar.

## Fase 1: kerntest zonder venster

**Wat:** een containerstack voor mailmonkey die de kerntest draait zonder open browservenster.

- Hergebruik de bestaande kerntest: `/?core` toont de uitkomst in de paginatitel en in
  `#core-results` (`.claude/config/mock-testing.md` → Core suite). Geen tweede testset.
- Het commando meldt per kernfunctie geslaagd of mislukt en eindigt alleen met exitcode 0 als
  alle vijf slagen. De Loop leest alleen die exitcode.
- De app en de Outlook-connector blijven buiten de container
  (`.claude/rules/coding-standards.md`).

**Waar:** een PromptManager-run; de Docker-engine voor agents is daar bereikbaar.

**Klaar als:**
- het commando dezelfde uitkomst geeft als `/?core` in de browser van de desktop-app (5 van 5);
- één opzettelijk gebroken kernfunctie het commando laat falen en die functie noemt
  (AC-implloop5, eerste helft); de breuk gaat niet mee in de commit.

**Dient:** AC-implloop4 en 5.

## Fase 2: aansluiting in de repo

**Wat:** alles wat de bestaande Loop in de repository van mailmonkey verwacht.

- **Loop-contract** (`.ai/loop.json`): de controles (syntaxcontrole en het commando uit fase 1),
  het releasecommando en de beschermde paden uit spec §3. Elk beschermd pad moet bestaan, anders
  is de startcontrole rood.
- **Setup per worktree** (`.promptmanager/compose-setup.sh`): krijgt de naam van het
  Compose-project als enige argument, schrijft de `.env` van de worktree en start niets. Na
  afloop moet de Compose-configuratie precies die naam dragen. De `.env` moet bestaan en de
  poort van de acceptatieomgeving bevatten; hij staat al in `.gitignore`.
- **Acceptatieomgeving** (`.promptmanager/acceptance-start.sh`): start de app met de nagebootste
  runtime en de testmails. De laatste regel van de uitvoer noemt de link, op de naam van het
  Compose-project en de poort uit de `.env` van die worktree. Een draaiende, gezonde container
  van dat project moet die poort publiceren.
  - `test/serve.py` luistert nu alleen op de eigen machine; in de container moet de pagina van
    buiten bereikbaar zijn.
  - De omgeving toont alleen verzonnen mail en heeft geen sleutel nodig.
- **Releasecommando:** draait in de hoofdmap en krijgt de branch van de Loop als laatste
  argument.
  - De commit die de server op die branch maakt, moet voorouder van `main` blijven: mergen, niet
    samenpersen. Geef de mergecommit een bericht volgens `.claude/rules/commits.md`.
  - Succes is exitcode 0 plus de uitkomstregel in het nieuwste deploylog onder `artifacts/` van
    de hoofdmap, met de nieuwe commit en de vorige commit als back-up.
  - Weigeren zonder wijziging en een verschoven `main` hebben elk een eigen exitcode.
  - Mislukt de push, draai dan de lokale merge terug (spec §8, Postcondities). Laat na een
    mislukking geen deploylog zonder uitkomstregel achter: dat blokkeert de volgende release.
  - Sluit af met de melding dat publiceren met `/publish` nog nodig is.
- **Beschrijvingen:** `.claude/config/project.md` → Environment en Where work runs,
  `.claude/config/mock-testing.md` en de skill `mock-test`.

Vindplaats van de exacte vormen (namen, sleutels, regels, exitcodes): de code van PromptManager,
`yii/services/chain/loop/` (`LoopRegistrationService`, `LoopAcceptanceEnvironment`,
`LoopReleaseService`) en `yii/services/worktree/` (`ComposeEngine`, `ComposeSetupRunner`). De
bestanden van AIMM zijn een werkend voorbeeld, geen sjabloon.

**Waar:** een PromptManager-run.

**Klaar als:**
- de setup en de acceptatieomgeving met de hand in een proefworktree een link geven die de
  eigenaar in de eigen browser opent;
- het releasecommando op een proefbranch slaagt met de uitkomstregel, en bij een nagebootste
  mislukte push `main` ongewijzigd laat;
- de regel "Loop contract" in de startcontrole groen is.

**Dient:** AC-implloop7, 9 en 10.

## Fase 3: inrichting in PromptManager

**Wat:** de bouwstenen in het project Mailmonkey. Elke template en rol vraagt een goedkeuring
van de eigenaar.

- **Stackwissel** van Static naar Compose, pas nadat fase 2 op `main` staat: zonder het
  setupscript mislukt de setup van elke nieuwe worktree.
- **Projecttoelating:** de lijst met projecten die Loops mogen starten staat in de configuratie
  van PromptManager. Dat is een aparte taak in het PromptManager-project.
- **Twee rollen:** een ontwikkelaar en één controlerende rol (spec §3).
- **Vijf templates**, kort en op doel en intentie.
  - De uitvoervorm van Review, Triage en het verslag van de Acceptance-stap levert de server;
    neem die niet over in de templates.
  - De rol van een staptemplate is zijn standaardrol; de E-mailexpert komt via een rollabel bij
    Review. De Supervisor draagt zijn rol in zijn templatetekst.
  - Acceptance: zet de zin dat de keuzes van het echte model niet zijn getest
    (`.claude/rules/testing.md`) in het bewijs van de kernteststap, niet als open stap; een open
    stap geeft bij elk aanbod het advies "onvolledig".
- **Loop-type "Implementation":** precies één startstap Build, één Review, één Triage, één
  Acceptance, en het Supervisor-template gekozen; modellen per stap als AIMM.

**Waar:** de template- en roltools van PromptManager, vanuit een run of een gekoppelde
Claude-sessie; de stackwissel in de projectinstellingen.

**Klaar als:** de startcontrole alle bouwstenen groen toont, ook "Project allowed"
(AC-implloop1), en de vier staptemplates hun rol tonen (AC-implloop2).

## Acceptatie

De eerste Loop, op het keuzelogboek, is de acceptatie van deze spec (spec §7, Blokkeert-door).
AC-implloop3 wordt daar voor één startplek waargenomen; de andere volgt bij de tweede Loop.
AC-implloop6 volgt bij de eerste spec die de kerntest raakt.
