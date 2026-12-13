# Functionele specificatie: implementatieloop

**Feature-map:** `.ai/features/.archive/06-implementatieloop/`
**Status:** accepted
**Feature-slug:** implloop
**Aangemaakt:** 2026-12-10

---

## 1. Doel en context **[verplicht]**

**Kernbericht (één zin):** De eigenaar start vanuit een Claude-sessie of het Loops-menu van PromptManager een Loop op een spec, test en accepteert de aangeboden versie in de browser, en na die acceptatie staat de versie op `main`, klaar om te publiceren.

Nu gaat een update met de hand en verspreid over twee plekken. Een run in PromptManager kan bouwen en committen, maar niet testen in een browser en niet publiceren. Daarvoor is een aparte Claude-sessie op de computer van de eigenaar nodig. Elke overdracht kost tijd en kan vergeten worden. AIMM levert al via een Loop: bouwen, controleren, review, acceptatie en release. Mailmonkey krijgt dezelfde Loop.

Een Loop werkt alleen met een ingericht Loop-type in het eigen project: een startstap Build, de stappen Review, Acceptance en Triage, en een Supervisor, elk met een prompt template. PromptManager zoekt die templates alleen in het project van het Loop-type. De templates van AIMM zijn op AIMM geschreven en zwaar; mailmonkey schrijft vijf eigen, korte templates die op doel en intentie sturen (`.claude/rules/workflow.md`), met die van AIMM alleen als voorbeeld. Elk staptemplate toont in PromptManager zijn rol. Deze inrichting is het eerste deel.

De release betekent hier: de geaccepteerde versie staat op `main` en is gepusht. Publiceren naar de artifact kan alleen de Claude-installatie op de computer van de eigenaar, niet de container van PromptManager; zo is op 2026-12-10 vastgesteld. De Loop haalt de overdracht voor het testen weg; publiceren blijft daarom één handeling van de eigenaar na de Loop (`/publish`).

Grens met `.claude/rules/owner-needs.md`: de acceptatie in de Loop is de goedkeuring van de eigenaar voor een nieuwe versie op `main` (behoefte 2); `.claude/rules/publishing.md` blijft gelden.

---

## 2. Actoren **[verplicht]**

| Actor | Rol | Toegang / recht |
|-------|-----|-----------------|
| Eigenaar | Kiest rollen en modellen, start de Loop, test de aangeboden versie, accepteert of wijst af, publiceert daarna | eigenaar |
| Claude-sessie van de eigenaar | Start de Loop op verzoek van de eigenaar via de tools van PromptManager | handelt namens de eigenaar |
| PromptManager-Loop | Bouwt, controleert, reviewt, probeert uit, biedt aan en voert de release uit | schrijft in de eigen worktree en op `main` |

---

## 3. Scope **[verplicht]**

### In scope

Deel 1, de inrichting:

- Vijf eigen prompt templates in het project Mailmonkey (Build, Review, Acceptance, Triage, Supervisor), kort en op doel en intentie, geschreven voor mailmonkey: de kerntest als bewijs, `main` als release, en de behoeften uit `.claude/rules/owner-needs.md`.
- Per staptemplate een rol, om te beginnen met twee nieuwe rollen: een ontwikkelaar voor Build en Triage, en één controlerende rol voor Review en Acceptance. De E-mailexpert doet vast mee in Review. De Supervisor draagt zijn rol in zijn templatetekst.
- Een Loop-type "Implementation" in het project Mailmonkey met die vier stappen en een Supervisor, om te beginnen met dezelfde modellen per stap als AIMM.
- Het Loop-contract van mailmonkey: welke controles draaien, welk commando de release doet, en welke paden een Loop alleen met akkoord van de eigenaar wijzigt (de kerntest met zijn testmails en nagebootste runtime, wat de kerntest zonder venster uitvoert, het releasecommando en het contract zelf).

Deel 2, levering:

- Een Loop starten op een spec in `.ai/features/`, vanuit een Claude-sessie van de eigenaar of vanuit het Loops-menu van PromptManager.
- Een eigen containerstack voor mailmonkey, alleen voor de kerntest en de acceptatieomgeving: de bestaande Loop start een acceptatieomgeving alleen voor een project met zo'n stack. De app en de Outlook-connector blijven erbuiten.
- Controles: syntaxcontrole en de automatische kerntest (`.claude/rules/testing.md`), zonder open browservenster.
- Een acceptatieomgeving per Loop: de app met de nagebootste runtime en de testmails, te openen in de browser van de eigenaar; de Acceptance-stap probeert de versie daar eerst zelf uit.
- Release na acceptatie: naar `main` en pushen, met de vorige commit op `main` als back-up, een uitkomstregel die PromptManager als geslaagde levering herkent, en de melding dat publiceren met `/publish` nog nodig is.

### Niet in scope

- Automatisch publiceren naar de artifact — dat vraagt een onbeheerde taak met het Claude-account van de eigenaar, waarvan de werking niet bewezen is; de eigenaar publiceert met `/publish`, en een publicatiebrug kan later een eigen spec worden.
- De Outlook-connector automatisch bijwerken — dat vraagt een herstart van de desktop-app, en dat moment kiest de eigenaar zelf; na een geaccepteerde commit die de connector wijzigt, werkt de eigenaar de geïnstalleerde connector zelf bij.
- Testen tegen de echte mailbox — de Loop werkt alleen met testmails, zodat geen echte mail wordt aangeraakt.
- De Loop-motor van PromptManager veranderen — mailmonkey sluit aan op de bestaande Loop.
- De templates van AIMM kopiëren of wijzigen — mailmonkey schrijft eigen templates; AIMM blijft ongemoeid.
- Een bugfixlus en een Spec review-Loop — die volgen later op dezelfde bouwstenen.

---

## 4. Happy path **[verplicht]**

1. Eenmalig: de vijf templates met rollen, het Loop-type en het Loop-contract staan klaar; de startcontrole van PromptManager toont alle bouwstenen groen.
2. De eigenaar start een Loop op `.ai/features/<naam>/spec.md`, in een Claude-sessie of in het Loops-menu van PromptManager; PromptManager maakt een worktree voor de run.
3. De Loop bouwt de wijziging, draait de controles inclusief de kerntest, laat reviewen en herstelt bevindingen.
4. De Acceptance-stap probeert de versie uit in de acceptatieomgeving.
5. De Loop biedt de versie aan met een link naar de acceptatieomgeving en het verslag van de Acceptance-stap.
6. De eigenaar test de nagebootste app en accepteert.
7. De release zet de wijziging op `main` en pusht.
8. De Loop toont de levering met de nieuwe commit, de vorige als back-up en de melding dat publiceren nog nodig is.
9. Na de Loop publiceert de eigenaar met `/publish` in een desktop-sessie en heropent het MailMonkey-venster.

---

## 5. Edge cases **[verplicht]**

| Situatie | Functioneel gewenst gedrag |
|----------|----------------------------|
| Een stap heeft geen template | De startcontrole toont die bouwsteen rood en de Loop start niet. |
| Een Loop-stap wijzigt een beschermd pad | De Loop legt de wijziging met het pad voor aan de eigenaar en biedt zonder diens akkoord geen versie aan. |
| De kerntest faalt in de Loop | De versie wordt niet aangeboden; Triage krijgt de mislukte kernfunctie als bevinding. |
| De eigenaar wijst af | Niets wordt gemerged; de reden gaat als bevinding naar de volgende ronde. |
| De push mislukt | De release faalt met die reden en de Loop toont geen levering. |

---

## 6. Acceptatiecriteria **[verplicht]**

- AC-implloop1 — De startcontrole van PromptManager toont voor het Loop-type van mailmonkey alle bouwstenen groen, met actieve templates van het project Mailmonkey voor Build, Review, Acceptance, Triage en Supervisor en ook "Project allowed".
- AC-implloop2 — De templates voor Build, Review, Acceptance en Triage tonen in PromptManager hun rol, en Review toont daarnaast de E-mailexpert.
- AC-implloop3 — Een Claude-sessie van de eigenaar en het Loops-menu van PromptManager starten elk een Loop op een mailmonkey-spec, en PromptManager toont die Loop.
- AC-implloop4 — De controles van de Loop draaien de kerntest zonder open browservenster, en het resultaat vermeldt per kernfunctie geslaagd of mislukt.
- AC-implloop5 — Een mislukte kernfunctie laat de controle falen en blokkeert het aanbod.
- AC-implloop6 — Wijzigt een Loop-stap een beschermd pad, dan meldt de Loop dat pad aan de eigenaar en biedt hij zonder diens akkoord geen versie aan.
- AC-implloop7 — Het aanbod bevat een link naar de acceptatieomgeving en het verslag van de Acceptance-stap.
- AC-implloop8 — Zonder acceptatie van de eigenaar produceert de Loop geen commit met de gebouwde wijziging op `main`.
- AC-implloop9 — Na acceptatie staat de geaccepteerde commit op `main` en op de remote, en PromptManager toont de Loop als geleverd.
- AC-implloop10 — Een geslaagde release vermeldt de nieuwe commit op `main`, de vorige commit als back-up en dat publiceren met `/publish` nog nodig is.

---

## 7. Impact op bestaande flows en data **[verplicht]**

- **Raakt:** in PromptManager de prompt templates, rollen, rollabels en het Loop-type van het project Mailmonkey, de stack-instelling van het project (van Static naar Compose) en de lijst met projecten die Loops mogen starten; in mailmonkey het Loop-contract, de containerstack voor kerntest en acceptatieomgeving, de testopzet in `test/` met haar beschrijving (`.claude/config/mock-testing.md`, skill `mock-test`) en `.claude/config/project.md` → Environment en Where work runs.
- **Blokkeert:** de wijziging in het PromptManager-project die mailmonkey Loops toestaat. De eerste Loop start pas als deel 1 en deel 2 af zijn; deze spec zelf wordt dus zonder Loop gebouwd. De bouw begint met het bewijs dat de kerntest zonder venster in de containerstack dezelfde uitkomst geeft als in de browser; zonder dat bewijs heeft de rest geen waarde.
- **Blokkeert-door:** het keuzelogboek en de specs daarna worden via deze Loop geleverd. De eerste Loop, op het keuzelogboek, is de acceptatie van deze spec: daar worden AC-implloop3, 4 en 7 tot en met 10 waargenomen, AC-implloop3 voor één startplek; de andere startplek volgt bij de tweede Loop. AC-implloop5 wordt vooraf aangetoond met één opzettelijk gebroken kernfunctie; AC-implloop6 volgt bij de eerste spec die de kerntest raakt.
- **Effect op bestaande data:** geen; de Loop raakt de artifact en zijn versiegeschiedenis niet.
- **Effect op bestaande gebruikers:** publiceren blijft `/publish` vanuit een desktop-sessie; zolang de eigenaar dat niet doet, blijft de vorige versie live. Na de stackwissel heeft elke worktree van mailmonkey, ook een chat-worktree, de Docker-engine voor agents nodig.

---

## 8. Validatie en randvoorwaarden **[optioneel]**

- **Precondities:** de spec waarop de Loop start is gevalideerd en gecommit op `main`.
- **Invariants:** echte mail wordt in de hele Loop niet aangeraakt; een commit met de gebouwde wijziging komt via de Loop alleen na acceptatie op `main`.
- **Postcondities:** `main` bevat de geaccepteerde commit, of is ongewijzigd met een gemelde reden.
