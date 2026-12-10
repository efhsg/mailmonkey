# Functionele specificatie: implementatieloop

**Feature-map:** `.ai/features/implementatieloop/`
**Status:** draft
**Feature-slug:** implloop
**Aangemaakt:** 2026-12-10

---

## 1. Doel en context **[verplicht]**

**Kernbericht (één zin):** De eigenaar start vanuit Claude een Loop op een spec, accepteert de aangeboden versie, en na die acceptatie draait de nieuwe versie zonder verdere handelingen in de Inbox Manager-desktop-app.

Nu gaat een update met de hand en verspreid over twee plekken. Een run in PromptManager kan bouwen en committen, maar niet testen in een browser en niet publiceren. Daarvoor is een aparte Claude-sessie op de computer van de eigenaar nodig. Elke overdracht kost tijd en kan vergeten worden. AIMM levert al via een Loop: bouwen, controleren, review, acceptatie en release. Mailmonkey krijgt dezelfde Loop.

Een Loop werkt alleen met een ingericht Loop-type in het eigen project: een startstap Build, de stappen Review, Acceptance en Triage, en een Supervisor, elk met een prompt template. PromptManager zoekt die templates alleen in het project van het Loop-type. De templates van AIMM zijn op AIMM geschreven en zwaar; mailmonkey schrijft vijf eigen, korte templates die op doel en intentie sturen (`.claude/rules/workflow.md`), met die van AIMM alleen als voorbeeld. Een rol hangt via een rollabel aan een template. Deze inrichting is het eerste deel.

De release betekent hier "publiceren naar de artifact van de eigenaar". Dat kan alleen de Claude-installatie op de computer van de eigenaar, niet de container van PromptManager; zo is op 2026-12-10 vastgesteld. De Loop heeft daarom een publicatiebrug naar die computer nodig.

Grens met `.claude/rules/owner-needs.md`: de acceptatie in de Loop is de goedkeuring van de eigenaar voor een nieuwe versie (behoefte 2). Zonder acceptatie komt niets live.

---

## 2. Actoren **[verplicht]**

| Actor | Rol | Toegang / recht |
|-------|-----|-----------------|
| Eigenaar | Kiest rollen en modellen, start de Loop, test de aangeboden versie, accepteert of wijst af | eigenaar |
| Claude-sessie van de eigenaar | Start de Loop op verzoek van de eigenaar via de tools van PromptManager | handelt namens de eigenaar |
| PromptManager-Loop | Bouwt, controleert, reviewt, probeert uit, biedt aan en voert de release uit | schrijft in de eigen worktree en op `main` |
| Publicatiebrug op de computer van de eigenaar | Publiceert een geaccepteerde versie naar de artifact en meldt de uitkomst | publiceert alleen naar de Inbox Manager-artifact |

---

## 3. Scope **[verplicht]**

### In scope

Deel 1, de inrichting:

- Vijf eigen prompt templates in het project Mailmonkey (Build, Review, Acceptance, Triage, Supervisor), kort en op doel en intentie, geschreven voor mailmonkey: de kerntest als bewijs, publiceren naar de artifact als release, en de behoeften uit `.claude/rules/owner-needs.md`.
- Per template een rol via een rollabel.
- Een Loop-type "Implementation" in het project Mailmonkey met die vier stappen en een Supervisor.
- Het Loop-contract van mailmonkey: welke controles draaien, welk commando de release doet, en welke paden een Loop niet mag wijzigen (de kerntest met zijn testmails, het releasecommando en het contract zelf).

Deel 2, levering:

- Een Loop starten vanuit een Claude-sessie op een spec in `.ai/features/`.
- Mailmonkey toevoegen aan de projecten waarvoor PromptManager Loops toestaat.
- Controles: syntaxcontrole en de automatische kerntest (`.claude/rules/testing.md`), zonder open browservenster.
- Een acceptatieomgeving per Loop: de app met de nagebootste runtime en de testmails, te openen in de browser van de eigenaar; de Acceptance-stap probeert de versie daar eerst zelf uit.
- Release na acceptatie: naar `main`, pushen, publiceren naar de artifact, met de vorige live versie als back-up, en een uitkomstregel die PromptManager als geslaagde levering herkent.
- Het adres van de artifact staat in de instellingen van de publicatiebrug op de computer van de eigenaar, niet in de publieke repository.

### Niet in scope

- De Outlook-connector automatisch bijwerken — dat vraagt een herstart van de desktop-app, en dat moment kiest de eigenaar zelf.
- Testen tegen de echte mailbox — de Loop werkt alleen met testmails, zodat geen echte mail wordt aangeraakt.
- De Loop-motor van PromptManager veranderen — mailmonkey sluit aan op de bestaande Loop.
- De templates van AIMM kopiëren of wijzigen — mailmonkey schrijft eigen templates; AIMM blijft ongemoeid.
- Het venster van de desktop-app automatisch herladen — de eigenaar sluit en heropent het; dat is een aparte wens.
- Een bugfixlus en een Spec review-Loop — die volgen later op dezelfde bouwstenen.

---

## 4. Happy path **[verplicht]**

1. Eenmalig: de vijf templates met rollen, het Loop-type en het Loop-contract staan klaar; de startcontrole van PromptManager toont alle bouwstenen groen.
2. De eigenaar vraagt in een Claude-sessie om een Loop te starten op `.ai/features/<naam>/spec.md`; PromptManager maakt een worktree voor de run.
3. De Loop bouwt de wijziging, draait de controles inclusief de kerntest, laat reviewen en herstelt bevindingen.
4. De Acceptance-stap probeert de versie uit in de acceptatieomgeving.
5. De Loop biedt de versie aan met een link naar de acceptatieomgeving en het verslag van de Acceptance-stap.
6. De eigenaar test de nagebootste app en accepteert.
7. De release zet de wijziging op `main`, pusht, en vraagt de publicatiebrug om te publiceren.
8. De publicatiebrug publiceert de geaccepteerde commit naar de artifact en meldt de nieuwe versie met de vorige als back-up.
9. De Loop toont "geleverd"; de eigenaar heropent het Inbox Manager-venster en ziet de nieuwe versie.

---

## 5. Edge cases **[verplicht]**

| Situatie | Functioneel gewenst gedrag |
|----------|----------------------------|
| Een stap heeft geen template | De startcontrole toont die bouwsteen rood en de Loop start niet. |
| Een Loop-stap wijzigt een beschermd pad | De Loop accepteert die wijziging niet en meldt het pad. |
| De kerntest faalt in de Loop | De versie wordt niet aangeboden; Triage krijgt de mislukte kernfunctie als bevinding. |
| De eigenaar wijst af | Niets wordt gemerged of gepubliceerd; de reden gaat als bevinding naar de volgende ronde. |
| De live artifact is na het aanbod door iemand anders gewijzigd | De publicatie overschrijft niets; de release faalt met de melding dat de live versie veranderd is. |
| De publicatiebrug draait niet (computer uit, geen sessie) | De release wacht een begrensde tijd en faalt dan met "publicatiebrug niet bereikbaar"; live blijft de vorige versie. |
| De publicatie mislukt na de push | De vorige versie blijft live; de Loop meldt dat `main` voorloopt op de live versie en hoe de eigenaar de publicatie opnieuw start. |
| De Claude-login op de computer van de eigenaar is verlopen | De publicatiebrug meldt dat aanmelden niet lukt; er gebeurt niets live. |

---

## 6. Acceptatiecriteria **[verplicht]**

- AC-implloop1 — Het project Mailmonkey bevat actieve prompt templates voor Build, Review, Acceptance, Triage en Supervisor, en geen ervan vermeldt de containerstack, het controlescript of de deploy van AIMM.
- AC-implloop2 — Elk van de vijf templates toont een rol via een rollabel.
- AC-implloop3 — De startcontrole van PromptManager toont voor het Loop-type van mailmonkey alle bouwstenen groen, ook "Project allowed".
- AC-implloop4 — Een Claude-sessie van de eigenaar start een Loop op een mailmonkey-spec, en PromptManager toont die Loop.
- AC-implloop5 — De controles van de Loop draaien de kerntest zonder open browservenster, en het resultaat vermeldt per kernfunctie geslaagd of mislukt.
- AC-implloop6 — Een mislukte kernfunctie blokkeert het aanbod.
- AC-implloop7 — De Loop weigert een wijziging aan een beschermd pad en meldt welk pad.
- AC-implloop8 — Het aanbod bevat een link naar de acceptatieomgeving en het verslag van de Acceptance-stap.
- AC-implloop9 — Zonder acceptatie van de eigenaar produceert de Loop geen nieuwe live versie.
- AC-implloop10 — Na acceptatie toont de Inbox Manager-artifact de nieuwe versie zonder handeling van de eigenaar, behalve het venster heropenen.
- AC-implloop11 — Een geslaagde release vermeldt de nieuwe live versie en de vorige versie als back-up.
- AC-implloop12 — De publicatie weigert een live versie te overschrijven die na het aanbod is veranderd, en meldt dat.
- AC-implloop13 — Bij een onbereikbare publicatiebrug faalt de release binnen een vaste tijd met die reden, en blijft de vorige versie live.
- AC-implloop14 — De publicatiebrug weigert te publiceren naar een andere artifact dan Inbox Manager, of een commit die niet in `main` staat.
- AC-implloop15 — De publieke repository bevat geen adres of slug van de artifact.

---

## 7. Impact op bestaande flows en data **[verplicht]**

- **Raakt:** in PromptManager de prompt templates, rollen, rollabels en het Loop-type van het project Mailmonkey, en de lijst met projecten die Loops mogen starten; in mailmonkey het Loop-contract, de skill `publish`, de testopzet in `test/` en `.claude/config/project.md` → Where work runs.
- **Blokkeert:** deel 1 moet af zijn voordat een Loop kan starten; verder de wijziging in PromptManager die mailmonkey Loops toestaat, en een werkende Claude-login op de computer van de eigenaar.
- **Blokkeert-door:** het keuzelogboek en de specs daarna worden via deze Loop geleverd.
- **Effect op bestaande data:** geen; de artifact houdt zijn versiegeschiedenis, de vorige versie blijft terug te zetten.
- **Effect op bestaande gebruikers:** de handmatige weg (`/publish` vanuit een desktop-sessie) blijft beschikbaar als terugval.

---

## 8. Validatie en randvoorwaarden **[optioneel]**

- **Precondities:** de spec waarop de Loop start is gevalideerd; de publicatiebrug is actief.
- **Invariants:** echte mail wordt in de hele Loop niet aangeraakt; live komt alleen een geaccepteerde commit.
- **Postcondities:** de live artifact draait de geaccepteerde commit, of de vorige versie met een gemelde reden.

---

## 10. Open punten **[optioneel]**

- **OP-implloop-A** — Welke rol krijgt elk template? Voorstel: een ontwikkelaar voor Build en Triage, een reviewer voor Review met de E-mailexpert erbij waar gedrag de eigenaar raakt, een tester voor Acceptance, en een regisseur voor de Supervisor. Beslist: eigenaar.
- **OP-implloop-B** — Welke modellen per stap? Voorstel: zoals bij AIMM (Claude Opus voor Build, Acceptance, Triage en Supervisor; Codex voor Review). Beslist: eigenaar.
- **OP-implloop-C** — Hoe maakt de acceptatieomgeving van PromptManager een poort bereikbaar voor een project zonder eigen containerstack? Beslist: ontwikkelaar, na onderzoek van de acceptatie bij AIMM.
- **OP-implloop-D** — Publiceert de Claude-CLI op de computer van de eigenaar betrouwbaar zonder open venster? Vastgesteld is alleen dat de tool er is. Beslist: ontwikkelaar, met een proefpublicatie.
- **OP-implloop-E** — Wil de eigenaar een achtergrondtaak op de eigen computer die met het eigen Claude-account publiceert, en hoe lang mag de release erop wachten? Beslist: eigenaar.
- **OP-implloop-F** — Mailmonkey toevoegen aan de projecten met Loops is een wijziging in PromptManager zelf. Gebeurt die in het PromptManager-project? Beslist: eigenaar.
