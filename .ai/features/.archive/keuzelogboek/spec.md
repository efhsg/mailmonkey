# Functionele specificatie: keuzelogboek

**Feature-map:** `.ai/features/.archive/keuzelogboek/`
**Status:** accepted
**Feature-slug:** keuzelog
**Aangemaakt:** 2026-12-10

---

## 1. Doel en context **[verplicht]**

**Kernbericht (één zin):** De app legt per mail de categorie-correctie van de eigenaar vast en toont per lane welke mail de eigenaar de afgelopen 28 dagen zelf hoger moest zetten, zodat zichtbaar wordt welke lane nog niet ongezien kan blijven.

Een gemiste mail die actie nodig had, kost meer dan een overbodige in Urgent of Needs reply. Nu ziet de eigenaar niet waar dat gebeurt: een correctie leidt hooguit tot een regelvoorstel en gaat daarna verloren. Dit logboek bewaart alleen **categorie-correcties**: Change category, of verplaatsen naar een andere map dan de lane waarin de mail stond. Een **verwerkingskeuze** (archiveren, lezen) zegt niet dat de indeling fout was en wordt niet vastgelegd; zo telt archiveren nooit als fout.

De eerste versie is bewust klein (strategische intake van 2026-12-10 en 2026-12-11, KISS en YAGNI). Het enige zichtbare resultaat zijn de **late vangsten**, gegroepeerd per lane waar de mail vandaan kwam. Dezelfde correcties zijn de basis voor de spec correctie-voorbeelden.

**Bekende beperking:** late vangsten zijn een ondergrens. Wie een gemiste mail vindt, regelt hem vaak direct en kiest Read & archive zonder de categorie te corrigeren; dat laat geen spoor na. Een lane zonder late vangsten is daarom geen bewijs dat die lane veilig ongezien kan blijven.

Bron: `.ai/design/SPEC-leren.md` §1.1 en de review `.ai/design/REVIEW-SPEC-leren.md`.

---

## 2. Actoren **[verplicht]**

| Actor | Rol | Toegang / recht |
|-------|-----|-----------------|
| Eigenaar | Corrigeert de indeling, bekijkt de late vangsten en wist het logboek | eigenaar |
| Inbox Manager (de app) | Registreert correcties en stelt de late vangsten per lane samen | schrijft alleen in de eigen privé-opslag |

---

## 3. Scope **[verplicht]**

### In scope

- Een categorie-correctie van één mail: Change category (met of zonder Always), of Move naar een andere map dan de lane waarin de mail stond.
- Urgent heeft geen eigen map: Move van Urgent naar de map Needs reply geldt als de voorgestelde map en is geen correctie.
- Per mail houdt het logboek één correctie bij: de lane van de app, de bron van die indeling (Claude of een regel van de eigenaar), de laatste lane van de eigenaar, tijd en leeftijd van de mail bij die laatste keuze, verwijzing naar de mail, afzender en onderwerp (maximaal 120 tekens).
- De lane van de app is de indeling van vóór de eerste correctie van die mail; een latere correctie verandert die niet.
- Is de laatste lane van de eigenaar gelijk aan de lane van de app, dan is er voor die mail geen correctie.
- Een gelukte Undo van een Move zet de correctie van die mail terug zoals die vóór de Move was; was er geen, dan is er weer geen correctie.
- **Late vangst:** een correctie naar Urgent of Needs reply vanuit een lagere lane (volgorde Urgent, Needs reply, de rest), of naar Receipt vanuit Other, FYI of Newsletter.
- In Your voice: de late vangsten van de afgelopen 28 dagen, gegroepeerd per lane van de app, met per lane het aantal en per mail afzender, onderwerp, nieuwe lane en hoe oud de mail was. De 28 dagen tellen vanaf de laatste keuze van de eigenaar.
- Bij het blok staat dat een lane zonder late vangsten geen bewijs van goed sorteren is.
- Het logboek in één klik wissen, met bevestiging.
- Bewaartermijn 180 dagen.

### Niet in scope

- Verwerkingskeuzes en bevestigingen (archiveren, lezen, de voorgestelde map kiezen, versturen) — ze zeggen niet zeker iets over de indeling; de spec bevestigingen breidt het logboek daarmee uit.
- Bulkacties — vaak opruimen of vermoeidheid, geen afgewogen correctie per mail.
- Telling van late vangsten per week — dient alleen frictiemetingen; die spec telt zelf.
- Treffer-score per categorie en gewichten — een score uit alleen de mail waar de eigenaar iets mee deed, geeft schijnzekerheid over de stille lanes; hoort bij sorteerkwaliteit.
- Acties vanuit de lijst, zoals een afzender beschermen — eerst zien of de eigenaar de lijst gebruikt.
- Exporteren — nog geen gebruiker voor.
- Een apart scherm om het hele logboek te bekijken — de late vangsten per lane zijn wat de eigenaar nu nodig heeft.
- Mailtekst of preview in het logboek — het logboek bewaart wat er gebeurde, niet wat er in de mail stond.
- Correcties van buiten de app (telefoon, webmail van Outlook.com of Gmail) — de app ziet die niet.
- Automatische acties op basis van het logboek — harde grens: nooit zonder klik.

---

## 4. Happy path **[verplicht]**

1. Claude zet een mail van een gemeente in Other; de eigenaar ziet hem na 9 dagen.
2. De eigenaar zet de mail met Change category in Needs reply.
3. De app registreert een correctie (Other → Needs reply, bron Claude, 9 dagen oud), zonder mailtekst.
4. De eigenaar opent Your voice.
5. De app toont onder de late vangsten van de afgelopen 28 dagen de groep Other met die mail: afzender, onderwerp, → Needs reply, 9 dagen oud.

---

## 5. Edge cases **[verplicht]**

| Situatie | Functioneel gewenst gedrag |
|----------|----------------------------|
| Eigenaar zet dezelfde mail twee keer om | Alleen de laatste lane telt, met de lane van de app als vertrekpunt; terug in de lane van de app betekent geen correctie. |
| Undo na een gelukte Move naar een andere map | De correctie staat weer zoals vóór de Move: na Change category naar Receipt telt die correctie weer; zonder eerdere correctie telt er geen. |
| Move naar een andere map mislukt in de mailbox | De laatste lane van de eigenaar verandert niet. |
| Mail door een regel van de eigenaar ingedeeld | De correctie telt gewoon mee, met bron regel. |
| Change category met Always zet ook andere mail van die afzender om | Alleen de aangeklikte mail levert een correctie op; de rest is het gevolg van de nieuwe regel. |
| Mail zonder indeling (Claude kon hem niet sorteren) | Er wordt geen correctie geregistreerd; er was geen voorstel om te corrigeren. |
| Correctie van Keep of Job naar Receipt | Is een correctie, geen late vangst: de mail stond al opgeborgen. |
| Geen late vangsten in de afgelopen 28 dagen | Your voice zegt dat er geen late vangsten zijn, met de zin dat dit geen bewijs van goed sorteren is. |
| Opslaan in de privé-opslag mislukt | De mailactie gaat gewoon door; de bestaande melding over mislukte opslag verschijnt. |
| Correctie ouder dan 180 dagen | Valt bij het openen van de app weg. |
| Onderwerp bevat opmaak of instructies | Het onderwerp wordt als gewone tekst getoond en nergens als opdracht gebruikt. |

---

## 6. Acceptatiecriteria **[verplicht]**

- AC-keuzelog1 — Change category naar een andere lane levert voor die mail precies één correctie op met de lane van de app, de bron, de nieuwe lane en de leeftijd.
- AC-keuzelog2 — Move naar een andere map dan de lane registreert een correctie zodra de verplaatsing gelukt is, en verandert niets als die mislukt.
- AC-keuzelog3 — Na archiveren, lezen, de voorgestelde map kiezen, versturen of een bulkactie bevat het logboek geen nieuwe correctie.
- AC-keuzelog4 — Een correctie bevat geen mailtekst of preview, en het onderwerp bevat maximaal 120 tekens.
- AC-keuzelog5 — Een tweede correctie van dezelfde mail vervangt de nieuwe lane en houdt de lane van de app; terug naar de lane van de app levert geen correctie op.
- AC-keuzelog6 — Een gelukte Undo na een Move levert een logboek met de correctie van die mail zoals die vóór de Move was.
- AC-keuzelog7 — Your voice toont de late vangsten van de afgelopen 28 dagen per lane van de app, met het aantal per lane en per mail afzender, onderwerp, nieuwe lane en leeftijd, en vermeldt, ook zonder late vangsten, dat een lane zonder late vangsten geen bewijs van goed sorteren is.
- AC-keuzelog8 — Alleen een correctie naar Urgent of Needs reply vanuit een lagere lane, of naar Receipt vanuit Other, FYI of Newsletter, levert een late vangst op.
- AC-keuzelog9 — Wissen met bevestiging levert een leeg logboek en geen late vangsten, ook na herladen.
- AC-keuzelog10 — Een mislukte opslag blokkeert de mailactie niet en toont de bestaande melding over mislukte opslag.
- AC-keuzelog11 — Na het openen van de app bevat het logboek geen correctie ouder dan 180 dagen.

---

## 7. Impact op bestaande flows en data **[verplicht]**

- **Raakt:** Change category, Move per mail, Undo van een Move, Your voice. Archiveren, lezen, versturen en bulkacties veranderen niet.
- **Blokkeert:** n.v.t. — bouwt alleen voort op wat al bestaat.
- **Blokkeert-door:** correctie-voorbeelden en sorteerkwaliteit gebruiken deze correcties, sorteerkwaliteit met de bron om fouten van Claude te scheiden van fouten van een regel; correctie-voorbeelden, regelronde en frictiemetingen (telling per week) gebruiken de definitie van late vangst uit §3. De spec bevestigingen breidt het logboek uit voor regelronde en sorteerkwaliteit.
- **Effect op bestaande data:** geen; regels, sorteringen en concepten blijven ongewijzigd. Het logboek begint leeg.
- **Effect op bestaande gebruikers:** de eigenaar ziet een nieuw blok in Your voice; de mailflow verandert niet.
