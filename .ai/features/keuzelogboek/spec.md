# Functionele specificatie: keuzelogboek

**Feature-map:** `.ai/features/keuzelogboek/`
**Status:** draft
**Feature-slug:** keuzelog
**Aangemaakt:** 2026-12-10

---

## 1. Doel en context **[verplicht]**

**Kernbericht (één zin):** De app legt elke beslissing van de eigenaar vast en toont per categorie hoe goed Claude sorteert, zodat de verdere leerstappen een betrouwbare basis hebben.

Nu leert de app alleen als de eigenaar een regelvoorstel accepteert; alle andere keuzes gaan verloren. De review van `.ai/design/SPEC-leren.md` liet zien dat niet elke keuze hetzelfde betekent. Een **categorie-correctie** (Change category, of verplaatsen naar een andere map dan voorgesteld) zegt dat de indeling fout was. Een **verwerkingskeuze** (archiveren of lezen in de lane) zegt alleen wat de eigenaar met de mail deed. Dit logboek maakt dat onderscheid vanaf het begin. Het is de basis voor de specs correctie-voorbeelden, regelronde, frictiemetingen en sorteerkwaliteit.

Bron: `.ai/design/SPEC-leren.md` §1.1 en de review `.ai/design/REVIEW-SPEC-leren.md`.

---

## 2. Actoren **[verplicht]**

| Actor | Rol | Toegang / recht |
|-------|-----|-----------------|
| Eigenaar | Neemt beslissingen over mail; bekijkt, exporteert en wist het logboek | eigenaar |
| Inbox Manager (de app) | Registreert gebeurtenissen en berekent de score | schrijft alleen in de eigen privé-opslag |

---

## 3. Scope **[verplicht]**

### In scope

- Eén gebeurtenis per beslissing: categorie-correctie, bevestiging, verwerkingskeuze, Undo, bulkactie, regel toegevoegd of afgewezen.
- Per gebeurtenis: tijd, account, afzender, domein, ingekort onderwerp (maximaal 120 tekens), leeftijd van de mail, wat Claude voorstelde, wat de eigenaar deed, soort, of de mail geopend was, en of de mail hoger werd gezet.
- Weging: bevestiging via de hoofdknop in FYI of Newsletter 0,5; bulk in de eigen lane 0,3 per mail; bulk in Urgent en Needs reply 0.
- Treffer-score per categorie, met dekking, en met "te weinig om te oordelen" onder 10 beoordeelde mails.
- Late vangsten: mails die de eigenaar zelf hoger zette (naar Urgent, Needs reply of Receipt), met hun leeftijd.
- Bekijken, exporteren (JSON) en volledig wissen onder Your voice.
- Bewaartermijn 180 dagen.

### Niet in scope

- Mailtekst of preview in het logboek — het logboek bewaart alleen wat er gebeurde, niet wat er in de mail stond.
- Leren van aangepaste concepten — hangt af van een privacybesluit (SPEC-leren V3).
- Gebeurtenissen van buiten de app (telefoon, Outlook- of Gmail-web) — de app ziet die niet; de dekking bij de score maakt dat zichtbaar.
- Automatische acties op basis van het logboek — harde grens: nooit zonder klik.

---

## 4. Happy path **[verplicht]**

1. De eigenaar zet een mail uit Newsletter met Change category in Job.
2. De app registreert een categorie-correctie (Newsletter → Job), zonder mailtekst.
3. De eigenaar archiveert een oude mail in de Job-lane; de app registreert een verwerkingskeuze, die neutraal telt.
4. De eigenaar opent Your voice → Hoe goed sorteert Claude?
5. De app toont per categorie de score met dekking en het aantal late vangsten van de afgelopen week.

---

## 5. Edge cases **[verplicht]**

| Situatie | Functioneel gewenst gedrag |
|----------|----------------------------|
| Eigenaar klikt Undo direct na een actie | De vorige gebeurtenis telt niet meer mee in score en latere leerstappen; Undo zelf wordt geregistreerd. |
| Opslaan in de privé-opslag mislukt | De knop reageert gewoon; de app meldt eenmalig dat het logboek niet bijgewerkt kon worden en verliest geen mailactie. |
| Bulkactie over 200 mails | Eén gebeurtenis met aantal en verwijzingen; de knoppen worden er niet trager van. |
| Categorie met minder dan 10 beoordeelde mails | Score toont "te weinig om te oordelen" in plaats van een percentage. |
| Eigenaar wist alles | Logboek, score, late vangsten en de gegevens van andere leerstappen (meetset voor sorteerkwaliteit, metingen) zijn leeg. |
| Gebeurtenis ouder dan 180 dagen | Valt bij het openen van de app weg en telt niet meer mee. |
| Opslag heeft een groottegrens per document | De app verdeelt het logboek zo dat de grens niet wordt bereikt (zie OP-keuzelog-A). |

---

## 6. Acceptatiecriteria **[verplicht]**

- AC-keuzelog1 — Elke actie uit §3 registreert precies één gebeurtenis met de juiste soort (correctie, bevestiging of verwerkingskeuze).
- AC-keuzelog2 — Archiveren of lezen in een lane registreert een verwerkingskeuze en levert nooit een fout in de treffer-score.
- AC-keuzelog3 — Een gebeurtenis bevat geen mailtekst of preview; het onderwerp bevat maximaal 120 tekens.
- AC-keuzelog4 — Undo registreert de vorige gebeurtenis als ongedaan, en die telt daarna niet mee.
- AC-keuzelog5 — De score toont per categorie het percentage met dekking ("op 48 van 210 mails"), of "te weinig om te oordelen" onder 10 mails.
- AC-keuzelog6 — Een mail die de eigenaar hoger zet, registreert een late vangst met de leeftijd, en Your voice toont het weektotaal.
- AC-keuzelog7 — Bulk in Urgent of Needs reply levert gewicht 0 en is zichtbaar als aparte telling.
- AC-keuzelog8 — Exporteer levert een JSON-bestand met alle gebeurtenissen van de eigenaar.
- AC-keuzelog9 — Wis alles levert een leeg logboek en een lege score, ook na herladen.
- AC-keuzelog10 — Een mislukte opslag blokkeert de mailactie niet en meldt het probleem eenmalig.

---

## 7. Impact op bestaande flows en data **[verplicht]**

- **Raakt:** alle actieknoppen (per mail en bulk), Change category, Undo, regelvoorstellen, Your voice.
- **Blokkeert:** n.v.t. — het logboek bouwt alleen voort op wat al bestaat.
- **Blokkeert-door:** correctie-voorbeelden, regelronde, frictiemetingen en sorteerkwaliteit wachten op dit logboek.
- **Effect op bestaande data:** geen; bestaande regels, sorteringen en concepten blijven ongewijzigd. Het logboek begint leeg.
- **Effect op bestaande gebruikers:** de eigenaar ziet een nieuw blok in Your voice; de mailflow verandert niet.

---

## 10. Open punten **[optioneel]**

- **OP-keuzelog-A** — Ondersteunt de privé-opslag van de artifact lijsten of queries, en welke groottegrens geldt per document? Eerst nakijken met de capability-beschrijving; bepaalt hoe het logboek wordt opgedeeld. Beslist: ontwikkelaar, vóór de bouw.
