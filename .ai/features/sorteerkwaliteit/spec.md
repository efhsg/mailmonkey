# Functionele specificatie: sorteerkwaliteit

**Feature-map:** `.ai/features/sorteerkwaliteit/`
**Status:** draft
**Feature-slug:** sorteerkwaliteit
**Aangemaakt:** 2026-12-10

---

## 1. Doel en context **[verplicht]**

**Kernbericht (één zin):** Een vaste meetset uit de eigen beslissingen van de eigenaar laat vóór elke wijziging aan het sorteren zien of het beter wordt, en of geen mail die nooit gemist mag worden alsnog gemist wordt.

Wijzigingen aan de sorteeropdracht of aan de voorbeelden kunnen de ene categorie verbeteren en de andere verslechteren, zonder dat iemand het merkt. De meetset maakt dat meetbaar met hetzelfde model en abonnement als de app zelf. De review voegde een kleine mag-nooit-missen-set toe die de eigenaar zelf aanwijst, omdat Urgent te weinig voorbeelden heeft om op percentages te sturen.

Dit is een functie van de app voor de eigenaar, geen codetest: codetests blijven beperkt tot de kern (`.claude/rules/testing.md`).

Bron: `.ai/design/SPEC-leren.md` §2.2 en `.ai/design/REVIEW-SPEC-leren.md`.

---

## 2. Actoren **[verplicht]**

| Actor | Rol | Toegang / recht |
|-------|-----|-----------------|
| Eigenaar | Wijst mag-nooit-missen-mails aan; start een vergelijking; keurt een variant goed | eigenaar |
| Inbox Manager (de app) | Stelt de meetset samen, draait de vergelijking, toont het resultaat | leest en schrijft de eigen privé-opslag |
| Claude (sorteerder) | Sorteert de meetset met de huidige en de kandidaat-opdracht | geen schrijfrecht; alleen invoer |

---

## 3. Scope **[verplicht]**

### In scope

- Mails met een zekere juiste categorie:
  - Change category;
  - Move naar een andere map;
  - een correctie die later door een regel is bevestigd;
  - een hoofdknop-treffer op een geopende mail.
- Geen bulkacties en geen verwerkingskeuzes.
- Per categorie maximaal 60 mails; totaal ongeveer 300 tot 500. De nieuwste 20% blijft apart als controle.
- Mag-nooit-missen-set: de eigenaar markeert een mail met de knop Must never miss; doel 10 tot 30 mails.
- Compare sorting onder Your voice: huidige en kandidaat-opdracht naast elkaar, met score per categorie, verwarringsmatrix en de 10 mails waar de kandidaat slechter is.
- Onder 10 mails in een categorie toont de vergelijking "te weinig om te oordelen".
- Publicatieregel:
  - overall minstens gelijk;
  - geen categorie meer dan 5 procentpunt achteruit;
  - Urgent en Needs reply niet vaker gemist;
  - geen enkele fout op de mag-nooit-missen-set.

### Niet in scope

- Automatisch publiceren als een variant beter scoort — publiceren vraagt altijd goedkeuring van de eigenaar.
- Een vergelijking buiten de app (bijv. in een ontwikkelsessie) — dan draait niet hetzelfde model als de app.
- Maskeren van nummers in previews — technisch nog onbekend; volgt het besluit in OP-sorteerkwaliteit-A.

---

## 4. Happy path **[verplicht]**

1. Een ontwikkelaar levert een nieuwe versie van de app met een kandidaat-sorteeropdracht als variant.
2. De eigenaar opent Your voice → Compare sorting en start de vergelijking.
3. De app sorteert de meetset met beide opdrachten en toont per categorie oud tegenover nieuw.
4. De app meldt of de kandidaat de publicatieregel passeert, en toont de mails waar hij slechter is.
5. De eigenaar keurt de kandidaat goed; vanaf dan is die de standaard.

---

## 5. Edge cases **[verplicht]**

| Situatie | Functioneel gewenst gedrag |
|----------|----------------------------|
| Kandidaat mist één mag-nooit-missen-mail | De vergelijking faalt op de publicatieregel en toont die mail bovenaan. |
| Minder dan 200 mails in de meetset | De app meldt dat de set te klein is en toont de resultaten als indicatie. |
| Claude-limiet bereikt tijdens de vergelijking | De vergelijking stopt, toont tot waar hij kwam, en levert geen oordeel over de publicatieregel. |
| Eigenaar wist alles | Meetset en mag-nooit-missen-set zijn leeg. |
| Mail in de meetset is in de mailbox verwijderd | Blijft in de meetset; de vergelijking gebruikt de bewaarde gegevens. |
| Eigenaar haalt een mail uit de mag-nooit-missen-set | Telt niet meer mee bij de volgende vergelijking. |

---

## 6. Acceptatiecriteria **[verplicht]**

- AC-sorteerkwaliteit1 — De meetset bevat geen bulkacties en geen verwerkingskeuzes, en alleen hoofdknop-treffers van geopende mails.
- AC-sorteerkwaliteit2 — Compare sorting toont per categorie de score van huidige en kandidaat-opdracht naast elkaar.
- AC-sorteerkwaliteit3 — Een categorie met minder dan 10 mails toont "te weinig om te oordelen".
- AC-sorteerkwaliteit4 — De vergelijking faalt op de publicatieregel bij één fout op de mag-nooit-missen-set, en toont die mail.
- AC-sorteerkwaliteit5 — De vergelijking meldt of de kandidaat de publicatieregel passeert, met de reden bij falen.
- AC-sorteerkwaliteit6 — Een kandidaat wordt alleen standaard na goedkeuring van de eigenaar; de app weigert automatisch overschakelen.
- AC-sorteerkwaliteit7 — De vergelijking draait alleen op een klik van de eigenaar en levert zichtbare voortgang.

---

## 7. Impact op bestaande flows en data **[verplicht]**

- **Raakt:** Your voice, de mailweergave (knop Must never miss), het publiceren van nieuwe versies.
- **Blokkeert:** keuzelogboek moet eerst af zijn; minimaal 200 mails voor een betrouwbare vergelijking. Het keuzelogboek legt alleen categorie-correcties vast; bevestigingen (treffers) moet deze spec zelf laten vastleggen.
- **Blokkeert-door:** elke latere wijziging aan de sorteeropdracht of correctie-voorbeelden gaat langs deze vergelijking.
- **Effect op bestaande data:** nieuwe gegevens in de privé-opslag (inclusief previews, zie OP-sorteerkwaliteit-A); bestaande data verandert niet.
- **Effect op bestaande gebruikers:** extra Claude-gebruik alleen bij een vergelijking (ongeveer 20 aanroepen per variant bij 500 mails).

---

## 10. Open punten **[optioneel]**

- **OP-sorteerkwaliteit-A** — Bewaren we de preview (maximaal 600 tekens) van mails in de meetset? Advies uit de review: ja, omdat termijnen en bedragen in de tekst staan; rekeningnummers en telefoonnummers zo mogelijk maskeren. Beslist: eigenaar.
