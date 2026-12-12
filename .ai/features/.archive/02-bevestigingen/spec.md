# Functionele specificatie: bevestigingen

**Feature-map:** `.ai/features/.archive/02-bevestigingen/`
**Status:** accepted
**Feature-slug:** bevestig
**Aangemaakt:** 2026-12-10

---

## 1. Doel en context **[verplicht]**

**Kernbericht (één zin):** Het keuzelogboek legt naast correcties ook vast wanneer de eigenaar de indeling volgt of een mail verwerkt, zodat regelronde uitzonderingen en sorteerkwaliteit zekere treffers kan tellen.

Het keuzelogboek bewaart alleen categorie-correcties. Regelronde heeft ook de keren nodig dat de eigenaar de indeling volgde of een mail verwerkte: juist die uitzonderingen houden een regel tegen die mail lager zet. Sorteerkwaliteit heeft mails nodig waarvan de juiste categorie zeker is. Deze uitbreiding legt beide één keer vast, voor beide specs.

Een **bevestiging** zegt dat de indeling klopte. Een **verwerkingskeuze** zegt alleen wat de eigenaar met de mail deed en telt nooit als fout van de indeling.

Bron: `.ai/design/SPEC-leren.md` §1.1 en de review `.ai/design/REVIEW-SPEC-leren.md`.

---

## 2. Actoren **[verplicht]**

| Actor | Rol | Toegang / recht |
|-------|-----|-----------------|
| Eigenaar | Klikt zoals altijd; wist het logboek | eigenaar |
| MailMonkey (de app) | Registreert bevestigingen en verwerkingskeuzes in het keuzelogboek | schrijft alleen in de eigen privé-opslag |

---

## 3. Scope **[verplicht]**

### In scope

- Bevestigingen en verwerkingskeuzes volgens AC-bevestig1 en AC-bevestig2.
- Per gebeurtenis: tijd, mailverwijzing, afzender, onderwerp (maximaal 120 tekens), leeftijd van de mail, lane, actie, soort en of de mail geopend was.
- Een mail telt alleen als geopend als de eigenaar vóór de actie de mail zelf in de lijst selecteerde, op ‘Show full message’ klikte of de mail vanuit de app in Gmail of Outlook.com opende.
- Undo maakt de bijbehorende gebeurtenis ongeldig.
- Wissen, bewaartermijn en het verbod op mailtekst van het keuzelogboek gelden ook hiervoor.

### Niet in scope

- Bulkacties — vaak opruimen of vermoeidheid, geen afgewogen keuze per mail.
- Een eigen scherm of telling — de gebruikers zijn regelronde en sorteerkwaliteit, niet de eigenaar.
- Een treffer-score — hoort bij sorteerkwaliteit.
- Acties van buiten de app — de app ziet die niet.

---

## 4. Happy path **[verplicht]**

1. Claude zet een bon in Receipt; de eigenaar opent hem en kiest Move to Receipt.
2. De app registreert een bevestiging (Receipt, geopend), zonder mailtekst.
3. De eigenaar archiveert een oude mail in Job; de app registreert een verwerkingskeuze.
4. Regelronde en sorteerkwaliteit lezen deze gebeurtenissen naast de correcties uit het keuzelogboek.

---

## 5. Edge cases **[verplicht]**

| Situatie | Functioneel gewenst gedrag |
|----------|----------------------------|
| Actie mislukt in de mailbox | Er wordt niets geregistreerd. |
| Eigenaar klikt Undo | De gebeurtenis telt niet meer mee. |
| Mail is eerst gecorrigeerd en daarna gearchiveerd | Beide gebeurtenissen blijven; de correctie bepaalt de categorie. |
| Onbekend of de mail geopend was | Telt als niet geopend. |
| Opslaan in de privé-opslag mislukt | De mailactie gaat gewoon door; de bestaande melding over mislukte opslag verschijnt. |

---

## 6. Acceptatiecriteria **[verplicht]**

- AC-bevestig1 — De app registreert één bevestiging bij Move naar de voorgestelde map, Read & archive als hoofdknop in FYI of Newsletter of een verstuurd antwoord in Urgent of Needs reply.
- AC-bevestig2 — In alle overige situaties registreert de app bij Read & archive, Archive, Mark as read of een verstuurd antwoord één verwerkingskeuze, nooit een fout van de indeling.
- AC-bevestig3 — Een bulkactie of een mislukte actie registreert niets.
- AC-bevestig4 — Een gebeurtenis bevat geen mailtekst of preview, en vermeldt of de mail geopend was.
- AC-bevestig5 — Undo levert een logboek waarin de bijbehorende gebeurtenis niet meer meetelt.
- AC-bevestig6 — Wissen van het keuzelogboek levert ook geen bevestigingen en verwerkingskeuzes meer, ook na herladen.

---

## 7. Impact op bestaande flows en data **[verplicht]**

- **Raakt:** de actieknoppen per mail, Send, Undo.
- **Blokkeert:** keuzelogboek moet eerst af zijn.
- **Blokkeert-door:** regelronde en sorteerkwaliteit.
- **Effect op bestaande data:** geen; het logboek krijgt alleen nieuwe soorten gebeurtenissen.
- **Effect op bestaande gebruikers:** geen zichtbare verandering; de mailflow blijft gelijk.
