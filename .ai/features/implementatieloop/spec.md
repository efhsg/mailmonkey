# Functionele specificatie: implementatieloop

**Feature-map:** `.ai/features/implementatieloop/`
**Status:** draft
**Feature-slug:** implloop
**Aangemaakt:** 2026-12-10

---

## 1. Doel en context **[verplicht]**

**Kernbericht (één zin):** De eigenaar start vanuit Claude een Loop op een spec, accepteert de aangeboden versie, en na die acceptatie draait de nieuwe versie zonder verdere handelingen in de Inbox Manager-desktop-app.

Nu gaat een update met de hand en verspreid over twee plekken. Een run in PromptManager kan bouwen en committen, maar niet testen in een browser en niet publiceren. Daarvoor is een aparte Claude-sessie op de computer van de eigenaar nodig. Elke overdracht kost tijd en kan vergeten worden. AIMM levert al via een Loop: bouwen, controleren, review, acceptatie door de eigenaar en release. Mailmonkey krijgt dezelfde Loop.

De release betekent hier "publiceren naar de artifact van de eigenaar". Dat kan alleen de Claude-installatie op de computer van de eigenaar, niet de container van PromptManager; zo is op 2026-12-10 vastgesteld. De Loop heeft daarom een brug nodig van PromptManager naar die computer.

Grens met `.claude/rules/owner-needs.md`: de acceptatie in de Loop is de goedkeuring van de eigenaar voor een nieuwe versie (behoefte 2). Zonder acceptatie komt niets live.

---

## 2. Actoren **[verplicht]**

| Actor | Rol | Toegang / recht |
|-------|-----|-----------------|
| Eigenaar | Start de Loop, test de aangeboden versie, accepteert of wijst af | eigenaar |
| Claude-sessie van de eigenaar | Start de Loop op verzoek van de eigenaar via de tools van PromptManager | handelt namens de eigenaar |
| PromptManager-Loop | Bouwt, controleert, reviewt, biedt aan en voert de release uit | schrijft in de eigen worktree en op `main` |
| Publicatiebrug op de computer van de eigenaar | Publiceert een geaccepteerde versie naar de artifact en meldt de uitkomst | publiceert alleen naar de Inbox Manager-artifact |

---

## 3. Scope **[verplicht]**

### In scope

- Een Loop starten vanuit een Claude-sessie op een spec in `.ai/features/`.
- Mailmonkey als project waarvoor PromptManager Loops toestaat.
- Controles in de Loop: syntaxcontrole en de automatische kerntest (`.claude/rules/testing.md`), zonder open browservenster.
- Een acceptatieomgeving per Loop: de app met de nagebootste runtime en de testmails, te openen in de browser van de eigenaar.
- Release na acceptatie: naar `main`, pushen, publiceren naar de artifact, met de vorige live versie als back-up.
- Een uitkomstregel van de publicatie die PromptManager als geslaagde levering herkent.
- Bij een mislukte publicatie blijft de vorige versie live en meldt de Loop de oorzaak.

### Niet in scope

- De Outlook-connector automatisch bijwerken — dat vraagt een herstart van de desktop-app, en dat moment kiest de eigenaar zelf.
- Testen tegen de echte mailbox — de Loop werkt alleen met testmails, zodat geen echte mail wordt aangeraakt.
- De Loop-motor van PromptManager zelf veranderen — mailmonkey sluit aan op de bestaande Loop; alleen de projectlijst verandert.
- Het venster van de desktop-app automatisch herladen — de eigenaar sluit en heropent het; een herlaadfunctie is een aparte wens.
- Een bugfixlus — die volgt later op dezelfde bouwstenen.

---

## 4. Happy path **[verplicht]**

1. De eigenaar vraagt in een Claude-sessie om een Loop te starten op `.ai/features/<naam>/spec.md`.
2. De Claude-sessie start de Loop in PromptManager; PromptManager maakt een worktree voor de run.
3. De Loop bouwt de wijziging, draait de controles inclusief de kerntest, laat reviewen en herstelt bevindingen.
4. De Loop biedt de versie aan met een link naar de acceptatieomgeving.
5. De eigenaar test de nagebootste app en accepteert.
6. De release zet de wijziging op `main`, pusht, en vraagt de publicatiebrug om te publiceren.
7. De publicatiebrug draait de kerntest op de geaccepteerde commit, publiceert naar de artifact en meldt de nieuwe versie met de vorige als back-up.
8. De Loop toont "geleverd"; de eigenaar heropent het Inbox Manager-venster en ziet de nieuwe versie.

---

## 5. Edge cases **[verplicht]**

| Situatie | Functioneel gewenst gedrag |
|----------|----------------------------|
| De kerntest faalt in de Loop | De versie wordt niet aangeboden; Triage krijgt de mislukte kernfunctie als bevinding. |
| De eigenaar wijst af | Niets wordt gemerged of gepubliceerd; de reden gaat als bevinding naar de volgende ronde. |
| De live artifact is na het aanbod door iemand anders gewijzigd | De publicatie overschrijft niets; de release faalt met de melding dat de live versie veranderd is. |
| De publicatiebrug draait niet (computer uit, geen sessie) | De release wacht een begrensde tijd en faalt dan met "publicatiebrug niet bereikbaar"; `main` is gepusht, live blijft de vorige versie. |
| De publicatie mislukt na de push | De vorige versie blijft live; de Loop meldt dat `main` voorloopt op de live versie en hoe de eigenaar de publicatie opnieuw start. |
| Twee Loops willen tegelijk leveren | De tweede wacht tot de eerste klaar is; er draait nooit meer dan één publicatie. |
| De Claude-login op de computer van de eigenaar is verlopen | De publicatiebrug meldt dat hij zich niet kan aanmelden; er gebeurt niets live. |

---

## 6. Acceptatiecriteria **[verplicht]**

- AC-implloop1 — Een Claude-sessie van de eigenaar start een Loop op een mailmonkey-spec, en PromptManager toont die Loop.
- AC-implloop2 — PromptManager weigert geen Loop-start voor mailmonkey omdat het project niet is toegestaan.
- AC-implloop3 — De controles van de Loop draaien de kerntest zonder open browservenster, en het resultaat vermeldt per kernfunctie geslaagd of mislukt.
- AC-implloop4 — Een mislukte kernfunctie blokkeert het aanbod.
- AC-implloop5 — Het aanbod bevat een link naar een acceptatieomgeving waarin de eigenaar de nagebootste app met testmails gebruikt.
- AC-implloop6 — Zonder acceptatie van de eigenaar produceert de Loop geen nieuwe live versie.
- AC-implloop7 — Na acceptatie toont de Inbox Manager-artifact de nieuwe versie zonder handeling van de eigenaar, behalve het venster heropenen.
- AC-implloop8 — Een geslaagde release vermeldt de nieuwe live versie en de vorige versie als back-up.
- AC-implloop9 — De publicatie weigert een live versie te overschrijven die na het aanbod is veranderd, en meldt dat.
- AC-implloop10 — Bij een onbereikbare publicatiebrug faalt de release binnen een vaste tijd met die reden, en blijft de vorige versie live.
- AC-implloop11 — De publicatiebrug weigert te publiceren naar een andere artifact dan Inbox Manager, of een commit die niet in `main` staat.
- AC-implloop12 — De publicatiebrug blokkeert een tweede publicatie zolang de eerste loopt.

---

## 7. Impact op bestaande flows en data **[verplicht]**

- **Raakt:** PromptManager-projectinstellingen (Loops toestaan voor mailmonkey), de skill `publish`, de testopzet in `test/`, `.claude/config/project.md` → Where work runs.
- **Blokkeert:** de afspraak in PromptManager dat mailmonkey Loops mag starten; een werkende Claude-login op de computer van de eigenaar.
- **Blokkeert-door:** de specs van het keuzelogboek en verder worden daarna via deze Loop geleverd.
- **Effect op bestaande data:** geen; de artifact houdt zijn versiegeschiedenis, de vorige versie blijft terug te zetten.
- **Effect op bestaande gebruikers:** de handmatige weg (`/publish` vanuit een desktop-sessie) blijft beschikbaar als terugval.

---

## 8. Validatie en randvoorwaarden **[optioneel]**

- **Precondities:** de spec waarop de Loop start is gevalideerd; `main` is gelijk aan de remote; de publicatiebrug is actief.
- **Invariants:** echte mail wordt in de hele Loop niet aangeraakt; live komt alleen een geaccepteerde commit.
- **Postcondities:** de live artifact draait de geaccepteerde commit, of de vorige versie met een gemelde reden.

---

## 10. Open punten **[optioneel]**

- **OP-implloop-A** — Hoe maakt de acceptatieomgeving van PromptManager een poort bereikbaar voor een project zonder eigen containerstack? Beslist: ontwikkelaar, na onderzoek van de acceptatie bij AIMM.
- **OP-implloop-B** — Publiceert de Claude-CLI op de computer van de eigenaar betrouwbaar zonder open venster? Vastgesteld is alleen dat de tool er is. Beslist: ontwikkelaar, met een proefpublicatie.
- **OP-implloop-C** — Wil de eigenaar een achtergrondtaak op de eigen computer die met het eigen Claude-account publiceert, en hoe lang mag de release erop wachten? Beslist: eigenaar.
- **OP-implloop-D** — Toestaan van Loops voor mailmonkey is een wijziging in PromptManager zelf. Gebeurt die in het PromptManager-project, en wordt het een instelling in plaats van een vaste lijst? Beslist: eigenaar.
