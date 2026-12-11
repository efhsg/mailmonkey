# Functionele specificatie: keuzelogboek

**Feature-map:** `.ai/features/keuzelogboek/`
**Status:** draft
**Feature-slug:** keuzelog
**Aangemaakt:** 2026-12-10

---

## 1. Doel en context **[verplicht]**

**Kernbericht (één zin):** De app legt elke categorie-correctie van de eigenaar vast en toont welke mail de eigenaar de afgelopen 7 dagen zelf hoger moest zetten, zodat zichtbaar wordt welke lane nog niet ongezien kan blijven.

Een gemiste mail die actie nodig had, kost meer dan een overbodige in Urgent of Needs reply. Nu ziet de eigenaar niet waar dat gebeurt: een correctie leidt hooguit tot een regelvoorstel en gaat daarna verloren. Dit logboek bewaart alleen **categorie-correcties**: Change category, of verplaatsen naar een andere map dan de lane waarin de mail stond. Een **verwerkingskeuze** (archiveren, lezen) zegt niet dat de indeling fout was en wordt niet vastgelegd; zo telt archiveren nooit als fout.

De eerste versie is bewust klein (strategische intake van 2026-12-10, KISS en YAGNI). Het enige zichtbare resultaat zijn de **late vangsten**: mail die de eigenaar zelf naar Urgent, Needs reply of Receipt zette, vanuit een lagere lane. Dezelfde correcties zijn de basis voor de spec correctie-voorbeelden.

Bron: `.ai/design/SPEC-leren.md` §1.1 en de review `.ai/design/REVIEW-SPEC-leren.md`.

---

## 2. Actoren **[verplicht]**

| Actor | Rol | Toegang / recht |
|-------|-----|-----------------|
| Eigenaar | Corrigeert de indeling, bekijkt de late vangsten en wist het logboek | eigenaar |
| Inbox Manager (de app) | Registreert correcties en stelt de lijst met late vangsten samen | schrijft alleen in de eigen privé-opslag |

---

## 3. Scope **[verplicht]**

### In scope

- Eén gebeurtenis per categorie-correctie van één mail: Change category (met of zonder Always), of Move naar een andere map dan de lane waarin de mail stond.
- Urgent heeft geen eigen map: Move van Urgent naar de map Needs reply geldt als de voorgestelde map en is geen correctie.
- Per gebeurtenis: tijd, verwijzing naar de mail, afzender, onderwerp (maximaal 120 tekens), leeftijd van de mail, de oude lane, de nieuwe lane, en of de mail hoger werd gezet.
- Hoger zetten: de nieuwe lane is Urgent, Needs reply of Receipt en staat hoger dan de oude, in de volgorde Urgent, Needs reply, Receipt, de rest.
- Oude lane: de lane van vóór de eerste correctie van die mail, dus de indeling van Claude.
- Per mail telt alleen de laatste correctie.
- Een gelukte Undo van een Move maakt de bijbehorende correctie ongeldig.
- In Your voice: de late vangsten van de afgelopen 7 dagen, met per mail afzender, onderwerp, van welke lane naar welke, en hoe oud de mail was.
- Daaronder het aantal late vangsten per week over de laatste 4 weken. Een week is een blok van 7 dagen, teruggeteld vanaf nu.
- Het logboek in één klik wissen, met bevestiging.
- Bewaartermijn 180 dagen.

### Niet in scope

- Verwerkingskeuzes en bevestigingen (archiveren, lezen, de voorgestelde map kiezen, versturen) — ze zeggen niet zeker iets over de indeling; de spec bevestigingen breidt het logboek daarmee uit.
- Bulkacties, ook Move all naar een andere map — vaak opruimen of vermoeidheid, geen afgewogen correctie per mail.
- Treffer-score per categorie en gewichten — een score uit alleen de mail waar de eigenaar iets mee deed, geeft schijnzekerheid over de stille lanes; hoort bij sorteerkwaliteit.
- Exporteren — nog geen gebruiker voor.
- Een apart scherm om het hele logboek te bekijken — de lijst met late vangsten is wat de eigenaar nu nodig heeft.
- Mailtekst of preview in het logboek — het logboek bewaart wat er gebeurde, niet wat er in de mail stond.
- Correcties van buiten de app (telefoon, webmail van Outlook.com of Gmail) — de app ziet die niet.
- Automatische acties op basis van het logboek — harde grens: nooit zonder klik.

---

## 4. Happy path **[verplicht]**

1. Claude zet een mail van een gemeente in Other; de eigenaar ziet hem na 9 dagen.
2. De eigenaar zet de mail met Change category in Needs reply.
3. De app registreert een correctie (Other → Needs reply, hoger gezet, 9 dagen oud), zonder mailtekst.
4. De eigenaar opent Your voice.
5. De app toont onder de late vangsten van de afgelopen 7 dagen die mail: afzender, onderwerp, Other → Needs reply, 9 dagen oud.

---

## 5. Edge cases **[verplicht]**

| Situatie | Functioneel gewenst gedrag |
|----------|----------------------------|
| Eigenaar zet dezelfde mail twee keer om | Alleen de laatste correctie telt; zet de eigenaar de mail terug in de oude lane, dan telt er geen correctie meer. |
| Undo na een Move naar een andere map lukt | De correctie telt niet meer mee en verdwijnt uit de late vangsten. |
| Move naar een andere map mislukt in de mailbox | Er wordt geen correctie geregistreerd. |
| Change category met Always zet ook andere mail van die afzender om | Alleen de aangeklikte mail levert een correctie op; de rest is het gevolg van de nieuwe regel. |
| Mail zonder indeling (Claude kon hem niet sorteren) | Er wordt geen correctie geregistreerd; er was geen voorstel om te corrigeren. |
| Minder dan 4 weken gebruik | De telling per week toont alleen de weken die er zijn. |
| Geen late vangsten in de afgelopen 7 dagen | Your voice zegt dat er de afgelopen 7 dagen geen mail hoger gezet is, zonder dit als bewijs van goed sorteren te brengen. |
| Opslaan in de privé-opslag mislukt | De mailactie gaat gewoon door; de bestaande melding over mislukte opslag verschijnt. |
| Gebeurtenis ouder dan 180 dagen | Valt bij het openen van de app weg. |
| Onderwerp bevat opmaak of instructies | Het onderwerp wordt als gewone tekst getoond en nergens als opdracht gebruikt. |

---

## 6. Acceptatiecriteria **[verplicht]**

- AC-keuzelog1 — Change category naar een andere lane registreert precies één correctie met oude lane, nieuwe lane en leeftijd.
- AC-keuzelog2 — Move naar een andere map dan de lane registreert een correctie zodra de verplaatsing gelukt is, en registreert niets als die mislukt.
- AC-keuzelog3 — Na archiveren, lezen, de voorgestelde map kiezen, versturen of een bulkactie bevat het logboek geen nieuwe correctie.
- AC-keuzelog4 — Een gebeurtenis bevat geen mailtekst of preview, en het onderwerp bevat maximaal 120 tekens.
- AC-keuzelog5 — Een tweede correctie van dezelfde mail vervangt de eerste; terug naar de oude lane levert geen correctie op.
- AC-keuzelog6 — Een gelukte Undo na een Move levert een logboek waarin die correctie niet meer meetelt.
- AC-keuzelog7 — Your voice toont de late vangsten van de afgelopen 7 dagen met afzender, onderwerp, oude en nieuwe lane, en leeftijd, en daaronder het aantal per week over de laatste 4 weken.
- AC-keuzelog8 — Een correctie naar een lagere of gelijkwaardige lane levert geen late vangst op.
- AC-keuzelog9 — Wissen met bevestiging levert een leeg logboek en een lege lijst met late vangsten, ook na herladen.
- AC-keuzelog10 — Een mislukte opslag blokkeert de mailactie niet en toont de bestaande melding over mislukte opslag.
- AC-keuzelog11 — Na het openen van de app bevat het logboek geen gebeurtenis ouder dan 180 dagen.

---

## 7. Impact op bestaande flows en data **[verplicht]**

- **Raakt:** Change category, Move per mail, Undo van een Move, Your voice. Archiveren, lezen, versturen en bulkacties veranderen niet.
- **Blokkeert:** n.v.t. — bouwt alleen voort op wat al bestaat.
- **Blokkeert-door:** correctie-voorbeelden en sorteerkwaliteit gebruiken deze correcties, frictiemetingen de late vangsten per week. De spec bevestigingen breidt het logboek uit voor regelronde en sorteerkwaliteit.
- **Effect op bestaande data:** geen; regels, sorteringen en concepten blijven ongewijzigd. Het logboek begint leeg.
- **Effect op bestaande gebruikers:** de eigenaar ziet een nieuw blok in Your voice; de mailflow verandert niet.
