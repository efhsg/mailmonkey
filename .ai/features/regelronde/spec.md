# Functionele specificatie: regelronde

**Feature-map:** `.ai/features/regelronde/`
**Status:** draft
**Feature-slug:** regelronde
**Aangemaakt:** 2026-12-10

---

## 1. Doel en context **[verplicht]**

**Kernbericht (één zin):** Eén keer per week stelt de app maximaal drie regels voor op basis van patronen in het keuzelogboek, elk met nagerekend bewijs en de uitzonderingen erbij, in plaats van te gokken na één klik.

De huidige regelvoorstellen verschijnen na één correctie. Dat onderbreekt vaak, en één beslissing is een zwakke basis. De review wees erop dat een drempel van 80% te laag is voor regels die mail uit belangrijke lanes halen, omdat juist de uitzonderingen vaak de dure mails zijn. Deze ronde bundelt voorstellen, rekent het bewijs zelf na en gebruikt strengere drempels voor alles wat mail lager zet.

Bron: `.ai/design/SPEC-leren.md` §1.3 en `.ai/design/REVIEW-SPEC-leren.md`.

---

## 2. Actoren **[verplicht]**

| Actor | Rol | Toegang / recht |
|-------|-----|-----------------|
| Eigenaar | Beoordeelt voorstellen: Add of Not now | eigenaar |
| Inbox Manager (de app) | Telt patronen, toetst drempels, rekent bewijs na | leest het eigen keuzelogboek |
| Claude | Kiest de regelvorm en schrijft de uitleg, op basis van tellingen | geen schrijfrecht; alleen invoer |

---

## 3. Scope **[verplicht]**

### In scope

- Start bij het openen van de app als de vorige ronde 7 dagen of langer geleden is en er minstens 30 nieuwe gebeurtenissen zijn.
- De app telt zelf per afzender, per domein en per afzender plus onderwerpwoord welke uitkomst volgde, en bij welke leeftijd.
- Drempels per richting:
  - mail hoger zetten: minstens 4 keer, minstens 80% gelijk;
  - mail lager zetten: minstens 6 keer, geen enkele uitzondering, nooit voor beschermde afzenders;
  - overige: minstens 4 keer, minstens 80% gelijk.
- Alleen categorie-correcties leveren een indelingsregel op; verwerkingskeuzes hooguit een opruimregel op leeftijd.
- Leeftijd eerst: is archiveren bij hoge leeftijd de uitkomst, dan een opruimregel in plaats van een indelingsregel.
- Geen domeinregels voor platforms en gratis maildomeinen; daar alleen afzender plus onderwerpwoorden.
- Maximaal 3 voorstellen, gesorteerd op hoeveel mails het scheelt, elk met bewijs en de uitzonderingen zelf.

### Niet in scope

- Een regel automatisch toevoegen — elke regel vraagt goedkeuring van de eigenaar.
- Een achtergrondtaak terwijl de app dicht is — de artifact draait alleen als hij open is.
- Bestaande regels automatisch verwijderen — opruimen van verouderde regels is een apart voorstel (midden-prioriteit uit de review).

---

## 4. Happy path **[verplicht]**

1. De eigenaar opent de app; de vorige ronde is 8 dagen geleden en er zijn 64 nieuwe gebeurtenissen.
2. De app telt de patronen en vindt kandidaten boven de drempel voor hun richting.
3. Claude kiest per kandidaat de regelvorm en schrijft de uitleg; de app rekent het bewijs na en laat ongeldige voorstellen vallen.
4. De app toont de kaart Weekoverzicht met maximaal 3 voorstellen, elk met bewijs en uitzonderingen.
5. De eigenaar kiest per voorstel Add of Not now; een toegevoegde regel geldt direct voor de lijst.

---

## 5. Edge cases **[verplicht]**

| Situatie | Functioneel gewenst gedrag |
|----------|----------------------------|
| Claude noemt een ander aantal dan de app telt | De app gebruikt alleen de eigen telling; een voorstel dat niet klopt vervalt. |
| Kandidaat zet een beschermde afzender lager | Wordt nooit voorgesteld, ook niet bij 100% overeenstemming. |
| Voorstel is eerder met Not now afgewezen | Komt niet terug in een volgende ronde. |
| Geen enkele kandidaat boven de drempel | Geen kaart; de volgende ronde start na weer 7 dagen. |
| Claude is niet bereikbaar | De ronde schuift op naar de volgende keer openen; geen foutmelding die de mailflow onderbreekt. |
| Kandidaat is een domeinregel voor een platform | Wordt omgezet naar afzender plus onderwerpwoorden, of vervalt. |

---

## 6. Acceptatiecriteria **[verplicht]**

- AC-regelronde1 — De app blokkeert een nieuwe ronde zolang de vorige minder dan 7 dagen geleden is of er minder dan 30 nieuwe gebeurtenissen zijn.
- AC-regelronde2 — Een voorstel dat mail lager zet, passeert alleen bij minstens 6 gevallen zonder uitzondering.
- AC-regelronde3 — De app weigert elk voorstel dat een beschermde afzender lager zet.
- AC-regelronde4 — De app weigert domeinregels voor platforms en gratis maildomeinen.
- AC-regelronde5 — Elk getoond voorstel vermeldt het nagerekende bewijs en de uitzonderingen zelf.
- AC-regelronde6 — De kaart toont maximaal 3 voorstellen, gesorteerd op het aantal mails dat het scheelt.
- AC-regelronde7 — De app weigert een voorstel waarvan Claude's getal afwijkt van de eigen telling.
- AC-regelronde8 — De app weigert in latere rondes een voorstel dat met Not now is afgewezen.

---

## 7. Impact op bestaande flows en data **[verplicht]**

- **Raakt:** de bestaande regelvoorstellen per klik, de regels onder Your voice, de lijst afgewezen voorstellen.
- **Blokkeert:** keuzelogboek moet eerst af zijn. Dat logboek legt alleen categorie-correcties vast; de bevestigingen en verwerkingskeuzes voor de uitzonderingen en opruimregels moet deze spec zelf laten vastleggen.
- **Blokkeert-door:** n.v.t.
- **Effect op bestaande data:** bestaande regels en afgewezen voorstellen blijven gelden; de ronde voegt alleen toe na goedkeuring.
- **Effect op bestaande gebruikers:** minder losse kaartjes (zie OP-regelronde-A), één weekoverzicht.

---

## 10. Open punten **[optioneel]**

- **OP-regelronde-A** — Blijven de kaartjes per klik bestaan? Advies uit de review: alleen na 2 gelijke correcties, behalve als de correctie mail hoger zet (dan meteen). Beslist: eigenaar, vóór de bouw.
