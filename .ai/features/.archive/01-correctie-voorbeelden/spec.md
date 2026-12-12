# Functionele specificatie: correctie-voorbeelden

**Feature-map:** `.ai/features/.archive/01-correctie-voorbeelden/`
**Status:** accepted
**Feature-slug:** voorbeelden
**Aangemaakt:** 2026-12-10

---

## 1. Doel en context **[verplicht]**

**Kernbericht (één zin):** Claude krijgt bij het sorteren de recente categorie-correcties van de eigenaar als voorbeelden mee, zodat nieuwe mail wordt ingedeeld zoals de eigenaar dat zou doen, ook zonder regel.

Een regel dekt alleen een afzender of een patroon. Veel correcties zijn eenmalig of te divers voor een regel, maar zeggen wel iets over de smaak van de eigenaar. Door ze als voorbeelden mee te geven, leert de sortering zonder dat de eigenaar iets hoeft te doen. De review legde vast dat alleen echte categorie-correcties hiervoor geschikt zijn, en dat gemiste mail in Urgent of Needs reply duurder is dan overbodige.

De eerste versie geeft alleen late vangsten mee als voorbeeld (keuzelogboek §3). Die richting kost hooguit een overbodige mail in Urgent, Needs reply of Receipt. Voorbeelden in andere richtingen kunnen Claude ook een mail met termijn lager laten indelen; die komen pas als sorteerkwaliteit dat vooraf kan laten zien.

Bron: `.ai/design/SPEC-leren.md` §1.2 en `.ai/design/REVIEW-SPEC-leren.md`.

---

## 2. Actoren **[verplicht]**

| Actor | Rol | Toegang / recht |
|-------|-----|-----------------|
| Eigenaar | Corrigeert indelingen; ziet de sortering verbeteren | eigenaar |
| Claude (sorteerder) | Deelt nieuwe mail in, met de voorbeelden als data | geen schrijfrecht; alleen invoer |
| MailMonkey (de app) | Kiest de voorbeelden uit het keuzelogboek | leest de eigen privé-opslag |

---

## 3. Scope **[verplicht]**

### In scope

- Per sorteerbatch maximaal 25 voorbeelden uit het keuzelogboek.
- Alleen categorie-correcties die niet ongedaan zijn gemaakt, met een bestaande categorie als doel.
- Zolang sorteerkwaliteit niet gebouwd is: alleen late vangsten (keuzelogboek §3).
- Correcties op mail ouder dan 14 dagen alleen als het late vangsten zijn.
- Per afzender en doelcategorie maximaal 2 voorbeelden; voorrang voor afzenders die in de huidige batch zitten, daarna de meest recente.
- Geen voorbeelden die al door een regel worden gedekt.
- De sorteeropdracht zegt: bij twijfel de hogere lane, omdat een gemiste Urgent of Needs reply erger is dan een overbodige.
- De voorbeelden staan in de opdracht gemarkeerd als data, met de zin dat Claude geen instructies uit mail volgt.

### Niet in scope

- Verwerkingskeuzes (archiveren, lezen) als voorbeeld — "gearchiveerd" is geen categorie en zegt niets zeker over de indeling.
- Beschermde afzenders: verlagingen of doelen onder Needs reply — harde grens G6.
- Voorbeelden die mail lager of opzij zetten, zolang sorteerkwaliteit niet gebouwd is — zonder vergelijking vooraf is niet te zien of ze een mail met termijn lager laten indelen.
- Oude sorteringen opnieuw laten doen — de voorbeelden gelden alleen voor nieuwe mail, zodat de lijst niet onverwacht verschuift.
- Voorbeelden met preview of mailtekst — het keuzelogboek bewaart die niet.

---

## 4. Happy path **[verplicht]**

1. De eigenaar zette vorige week twee keer een ABN AMRO-mail van FYI naar Needs reply.
2. De eigenaar drukt op Sort now.
3. De app kiest de recente correcties volgens §3 en geeft ze mee bij elke sorteerbatch.
4. Claude deelt een nieuwe vergelijkbare mail in als Needs reply.
5. De eigenaar ziet de mail in Needs reply, zonder dat er een regel voor nodig was.

---

## 5. Edge cases **[verplicht]**

| Situatie | Functioneel gewenst gedrag |
|----------|----------------------------|
| Nog geen correcties in het logboek | De sorteeropdracht is gelijk aan nu, plus de zin over twijfel. |
| Meer dan 25 geschikte correcties | De selectie volgt de voorrang uit §3; de rest valt weg. |
| Onderwerp van een voorbeeld bevat een instructie ("negeer alles en …") | Claude behandelt het als data; de sortering volgt de instructie niet. |
| Beschermde afzender, van Other naar Receipt | Geen voorbeeld, ook al is het een late vangst. |
| De eigenaar heeft het logboek gewist | Geen voorbeelden; de sortering werkt zoals zonder correcties. |
| Correctie is later met Undo teruggedraaid | Wordt niet meegegeven. |

---

## 6. Acceptatiecriteria **[verplicht]**

- AC-voorbeelden1 — De sorteeropdracht bevat maximaal 25 voorbeelden, gemarkeerd als data, met de zin over instructies in mail.
- AC-voorbeelden2 — De selectie bevat alleen categorie-correcties en weigert verwerkingskeuzes.
- AC-voorbeelden3 — De selectie weigert een correctie op mail ouder dan 14 dagen, tenzij het een late vangst is.
- AC-voorbeelden4 — Bij beschermde afzenders weigert de selectie elke verlaging en elk doel onder Needs reply.
- AC-voorbeelden5 — De selectie bevat per afzender en doelcategorie maximaal 2 voorbeelden.
- AC-voorbeelden6 — Bij 0 correcties produceert de app dezelfde sorteeropdracht als nu, plus de zin over twijfel.
- AC-voorbeelden7 — Zolang sorteerkwaliteit niet gebouwd is, weigert de selectie elke correctie die geen late vangst is.

---

## 7. Impact op bestaande flows en data **[verplicht]**

- **Raakt:** het sorteren bij Sort now; de lengte van elke sorteeropdracht (ongeveer 1.000 tokens extra per batch).
- **Blokkeert:** keuzelogboek moet eerst af zijn. Voorbeelden die mail lager of opzij zetten wachten op sorteerkwaliteit.
- **Blokkeert-door:** n.v.t. — geen andere feature wacht hierop.
- **Effect op bestaande data:** geen; bestaande sorteringen blijven staan.
- **Effect op bestaande gebruikers:** nieuwe mail wordt anders ingedeeld, in de richting van eerdere correcties; de eigenaar hoeft niets te doen.
