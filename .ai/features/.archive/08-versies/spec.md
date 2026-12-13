# Functionele specificatie: versies en wat is nieuw

**Feature-map:** `.ai/features/.archive/08-versies/`
**Status:** accepted
**Feature-slug:** versies
**Aangemaakt:** 2026-12-13

---

## 1. Doel en context **[verplicht]**

**Kernbericht (één zin):** De eigenaar ziet in MailMonkey welke versie hij draait en wat elke versie veranderde, en krijgt na een update één keer een melding, zodat geen nieuwe versie stil binnenkomt.

Op 12 en 13 december kwamen zeven features via Loops op `main` en gingen ze in één keer live. De app zelf zegt nergens welke versie draait of wat er veranderde: de eigenaar moet dat in Git of in de artefactgeschiedenis zoeken. Dat botst met `owner-needs.md` 2: nieuwe app-versies bereiken de eigenaar. Een versie-sectie met een korte lijst "What's new" en een eenmalige melding na een update lossen dat op.

De gegevens staan in de app zelf, zodat hij één bestand blijft en geen Git of artefactgeschiedenis hoeft te lezen.

---

## 2. Actoren **[verplicht]**

| Actor | Rol | Toegang / recht |
|-------|-----|-----------------|
| Eigenaar | Leest de versie en wat er nieuw is; sluit de melding na een update | eigenaar |
| MailMonkey (de app) | Toont versie en wat is nieuw; onthoudt welke versie de eigenaar al zag | eigen privé-opslag van het artefact |
| Bouwer in een Loop | Werkt versie en What's new bij | alleen de app in de worktree en bij versie 8 ook de bouwafspraak uit §3 |

---

## 3. Scope **[verplicht]**

### In scope

- Een sectie "Version" in Your voice, bij Safety en Measurements, met het versienummer, de releasedatum en een lijst "What's new".
- Het versienummer is een heel getal dat per vrijgegeven feature met één stijgt. Deze feature is versie 8.
- Elke versie in What's new heeft nummer, datum en één of twee zinnen in gewone woorden over wat de eigenaar merkt. De nieuwste staat bovenaan.
- What's new krijgt ook de zeven eerder vrijgegeven features, in volgorde van release op `main`:

  | Versie | Datum | Feature |
  |--------|-------|---------|
  | 1 | 2026-12-12 | 02-bevestigingen |
  | 2 | 2026-12-12 | 01-correctie-voorbeelden |
  | 3 | 2026-12-12 | 03-sorteerkwaliteit |
  | 4 | 2026-12-13 | 04-regelronde |
  | 5 | 2026-12-13 | 05-frictiemetingen |
  | 6 | 2026-12-13 | 06-implementatieloop |
  | 7 | 2026-12-13 | 07-nieuwsbrief-opzeggen |

  De tekst per versie volgt uit het kernbericht van de gearchiveerde spec. Versie 6 veranderde de app niet; de regel zegt dat nieuwe versies voortaan via een geteste Loop met acceptatie door de eigenaar komen.
- De eerste keer dat de eigenaar een nieuwere versie opent, toont de app een melding "Updated to version N" met een link naar What's new en een knop om te sluiten. Na sluiten verschijnt die melding voor die versie niet meer.
- De bouwafspraak voor Loops staat in `.claude/rules/workflow.md` onder Specs. Bij acceptatie ziet de eigenaar de nieuwe regel in What's new.

### Niet in scope

- Versies lezen uit Git of uit de artefactgeschiedenis — de app kan daar niet bij en blijft één bestand.
- Een volledige wijzigingslijst per commit — de eigenaar wil weten wat hij merkt, niet hoe het gebouwd is.
- Terugzetten naar een eerdere versie vanuit de app — dat gaat via Git en `/publish`; een knop zou een stille wijziging mogelijk maken.
- Versienummers met punten, zoals 1.2.3 — één ontwikkelaar; een heel getal per release volstaat (KISS).
- Het releasescript of `/publish` het nummer laten zetten — dan ziet de eigenaar de tekst pas na de release, niet bij de acceptatie.
- De keuzelogboek-feature van vóór de genummerde specs — de eigenaar koos voor de zeven features 01 tot en met 07.

---

## 4. Happy path **[verplicht]**

1. De eigenaar opent MailMonkey na een publicatie van versie 8.
2. De app ziet dat de eigenaar versie 8 nog niet zag en toont "Updated to version 8" met de link What's new.
3. De eigenaar klikt op de link; de app opent Your voice bij de sectie Version.
4. De sectie toont "Version 8", de datum en daaronder What's new van versie 8 tot en met 1.
5. De eigenaar sluit de melding; de app onthoudt dat versie 8 gezien is.
6. Bij het volgende openen van versie 8 verschijnt geen melding.

---

## 5. Edge cases **[verplicht]**

| Situatie | Functioneel gewenst gedrag |
|----------|----------------------------|
| Eerste keer openen met deze feature, nooit eerder een versie gezien | De melding verschijnt voor versie 8. |
| De eigenaar slaat versies over (bijvoorbeeld van 8 naar 10) | Eén melding voor de nieuwste versie; What's new toont alle versies, ook 9. |
| De eigenaar sluit de melding niet en opent de app opnieuw | De melding verschijnt opnieuw tot hij gesloten is of What's new geopend is. |
| De eigenaar wist wat de app bewaart | Bij het volgende openen verschijnt de melding van de huidige versie opnieuw; dat is onschuldig. |
| De opslag is niet beschikbaar | De sectie Version werkt; de melding verschijnt bij elk openen en de app meldt geen fout. |
| De bewaarde versie is hoger dan de huidige (eerdere versie teruggezet) | Geen melding; de sectie toont de huidige versie. |
| Een feature verandert alleen tests of documentatie | Geen nieuw versienummer en geen regel in What's new. |

---

## 6. Acceptatiecriteria **[verplicht]**

- AC-versies1 — Your voice toont een sectie Version met het huidige versienummer en de releasedatum.
- AC-versies2 — De sectie toont What's new met versie 8 tot en met 1, nieuwste bovenaan, elk met nummer, datum en een korte tekst.
- AC-versies3 — What's new bevat voor versies 1 tot en met 7 de features uit de tabel in §3, in die volgorde en met die datums.
- AC-versies4 — Bij het eerste openen van een versie die de eigenaar nog niet zag, toont de app één melding "Updated to version N" met een link naar What's new.
- AC-versies5 — Na sluiten van de melding of openen van What's new toont de app bij een volgend openen van dezelfde versie geen melding.
- AC-versies6 — Een bewaarde versie die hoger is dan de huidige levert geen melding op.
- AC-versies7 — Zonder beschikbare opslag toont de sectie Version de versie en meldt de app geen fout.
- AC-versies8 — Het tonen van de melding of de sectie produceert geen wijziging aan mail en geen verzoek aan Claude.
- AC-versies9 — De bouwafspraak vermeldt dat elke feature die de app verandert het versienummer verhoogt en een regel aan What's new toevoegt.

---

## 7. Impact op bestaande flows en data **[verplicht]**

- **Raakt:** Your voice (nieuwe sectie), het openen van de app (eenmalige melding), de privé-opslag (de laatst geziene versie), de bouwafspraak voor Loops.
- **Blokkeert:** n.v.t.
- **Blokkeert-door:** elke volgende feature die de app verandert; die levert voortaan een versie en een regel voor What's new.
- **Effect op bestaande data:** n.v.t.; er komt één bewaarde waarde bij, de laatst geziene versie, zonder mailinhoud. Wissen wist die ook.
- **Effect op bestaande gebruikers:** de eigenaar ziet na de publicatie één keer de melding voor versie 8.
