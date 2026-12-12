# Functionele specificatie: frictiemetingen

**Feature-map:** `.ai/features/05-frictiemetingen/`
**Status:** draft
**Feature-slug:** frictie
**Aangemaakt:** 2026-12-10

---

## 1. Doel en context **[verplicht]**

**Kernbericht (één zin):** De app meet wekelijks waar hij wringt (late vangsten, Undo's, mislukte acties, ongebruikte knoppen), zodat verbeteringen aan de app op meting berusten en niet op gevoel.

Verbeteren gebeurt nu op klachten van de eigenaar. Dat werkt, maar mist wat niet opvalt: knoppen die nooit gebruikt worden, acties die vaak mislukken, en vooral mail die te laat gezien wordt. De review noemde late vangsten de belangrijkste meting, en waarschuwde dat snelheid alleen niets zegt: sneller kan ook meer bulk uit vermoeidheid betekenen. De metingen bevatten alleen getallen, zodat ze veilig te delen zijn met een ontwikkelsessie.

**Geparkeerd** tot OP-frictie-A beantwoord is: de belangrijkste gebruiker, een ontwikkelsessie, kan de metingen nog niet lezen. De late vangsten per lane toont het keuzelogboek al.

Bron: `.ai/design/SPEC-leren.md` §2.1 en `.ai/design/REVIEW-SPEC-leren.md`.

---

## 2. Actoren **[verplicht]**

| Actor | Rol | Toegang / recht |
|-------|-----|-----------------|
| Eigenaar | Bekijkt de weekmetingen | eigenaar |
| MailMonkey (de app) | Telt en bewaart weektotalen | schrijft in de eigen privé-opslag |
| Ontwikkelsessie | Leest weektotalen om verbeteringen voor te stellen | lezer, alleen getallen |

---

## 3. Scope **[verplicht]**

### In scope

- Weektotalen, één per kalenderweek:
  - late vangsten per week, geteld uit de correcties in het keuzelogboek met de definitie van late vangst daar (keuzelogboek §3);
  - bulk in Urgent en Needs reply;
  - correcties per richting (Claude koos X, eigenaar koos Y), uit het keuzelogboek;
  - Undo-percentage per knop;
  - mislukte acties per foutsoort;
  - Finish-klikken;
  - knopgebruik per knop;
  - mails per sorteerronde en tijd tot "All done!".
- "Nooit gebruikt" pas na 4 weken; Undo, Send en Change category tellen daarbij niet mee.
- Een overzicht onder Your voice met de laatste 4 weken.
- De wisknop van het keuzelogboek wist ook de metingen.

### Niet in scope

- Afzenders, onderwerpen of mailtekst in de metingen — alleen getallen, zodat delen met een ontwikkelsessie veilig is.
- De wekelijkse ontwikkelronde zelf — hangt af van de vraag of een ontwikkelsessie de privé-opslag kan lezen (SPEC-leren V5).
- Doelen of alarmen op de metingen — eerst meten, daarna pas normen.
- Treffer-score per categorie — om dezelfde reden als in keuzelogboek §3; hoort bij sorteerkwaliteit.

---

## 4. Happy path **[verplicht]**

1. De eigenaar gebruikt de app een week zoals altijd.
2. De app telt bij elke actie mee en bewaart per kalenderweek één totaal.
3. De eigenaar opent Your voice → Metingen.
4. De app toont de laatste 4 weken, met late vangsten bovenaan.
5. Een ontwikkelsessie leest dezelfde weektotalen en stelt een verbetering voor in `.ai/design/FEATURES.md`.

---

## 5. Edge cases **[verplicht]**

| Situatie | Functioneel gewenst gedrag |
|----------|----------------------------|
| Minder dan 4 weken gebruik | "Nooit gebruikt" toont nog niets; de rest toont de beschikbare weken. |
| Een actie mislukt en slaagt na Finish | Telt als één mislukte actie en één Finish-klik, niet als twee acties. |
| Week zonder gebruik | Geen totaal voor die week; het overzicht slaat hem over. |
| Eigenaar wist het keuzelogboek | Metingen zijn ook leeg, ook na herladen. |
| Opslaan van het weektotaal mislukt | De mailactie gaat door; het totaal wordt bij de volgende actie opnieuw geprobeerd. |

---

## 6. Acceptatiecriteria **[verplicht]**

- AC-frictie1 — Een weektotaal bevat alleen getallen en geen afzender, onderwerp of mailtekst.
- AC-frictie2 — Het overzicht toont bovenaan de late vangsten per week, volgens de definitie van late vangst in het keuzelogboek.
- AC-frictie3 — Bulk in Urgent en Needs reply is zichtbaar als aparte telling.
- AC-frictie4 — Het overzicht toont mislukte acties per foutsoort, en Finish-klikken als aparte telling.
- AC-frictie5 — "Nooit gebruikt" toont pas na 4 weken knoppen, en vermeldt Undo, Send en Change category nooit.
- AC-frictie6 — Het overzicht toont de tijd tot "All done!" alleen naast het Undo-percentage en de late vangsten van dezelfde week.
- AC-frictie7 — Wissen van het keuzelogboek levert ook lege metingen, ook na herladen.

---

## 7. Impact op bestaande flows en data **[verplicht]**

- **Raakt:** actieknoppen, Finish-knop, foutmeldingen bij acties, Sort now, de "All done!"-melding, Your voice.
- **Blokkeert:** keuzelogboek moet eerst af zijn (late vangsten en correcties per richting komen daaruit). Bulk, Undo-tellingen, mislukte acties en knopgebruik legt het keuzelogboek niet vast; die telt deze spec zelf.
- **Blokkeert-door:** de wekelijkse ontwikkelronde (SPEC-leren §2.3).
- **Effect op bestaande data:** geen.
- **Effect op bestaande gebruikers:** een nieuw overzicht onder Your voice; de mailflow verandert niet.

---

## 10. Open punten **[optioneel]**

- **OP-frictie-A** — Kan een ontwikkelsessie de privé-opslag van de artifact lezen (SPEC-leren V5)? Zo niet, dan blijft deze spec geparkeerd of krimpt hij tot wat de eigenaar zelf gebruikt. Beslist: ontwikkelaar, vóór de bouw.
