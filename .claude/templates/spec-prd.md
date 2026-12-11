# Functionele specificatie: <feature-name>

**Feature-map:** `.ai/features/<feature-name>/`
**Status:** draft  <!-- toegestaan: draft | in-review | accepted; accepted na een review zonder blokkerende bevindingen; wijzig je een accepted spec, zet Status terug op draft -->
**Feature-slug:** <slug>  <!-- korte afkorting voor AC-prefix, bv. "multimodel", "scaffold" -->
**Aangemaakt:** <date-time>  <!-- eenmalig bij generatie; voor updates is git-log leidend, niet dit veld -->

<!--
=============================================================
PRD-CONTRACT
=============================================================
Dit document beschrijft WAT en WAAROM, niet HOE.

Verboden in dit document (implementatie-grens):
  - Klasse-, functie- of methode-namen
  - SQL-schema, CREATE/INSERT/UPDATE, migratie-syntax
  - Library-imports, framework-specifieke syntax, config-keys (.env)
  - Concrete endpoints of URL-paden, tenzij extern contract
  - Packagenamen, versies, "composer require ..."

Toegestaan (grens-verwijzingen):
  - Verwijzingen naar bestaande entiteit- of service-namen als grensaanduiding
    (bv. "consistent met AiRun-eigenaarschap"), zolang het geen implementatiekeuze
    prescribt.

Implementatie-detail hoort in `plan.md` naast dit bestand.

=============================================================
OMVANG (zie CLAUDE.md → Project Scale)
=============================================================
  - Begin bij de 3-5 kernpunten van de opdrachtgever; elk AC dient
    minstens één kernpunt.
  - Richtgrens: circa 15 AC's en 150 regels. Licht een overschrijding in
    §1 in één zin toe.
  - Voeg een eis alleen toe voor een concreet risico bij één ontwikkelaar
    met AI-agents; gelijktijdigheid tussen agents en worktrees telt mee.
  - Schrap of voeg samen voordat je toevoegt.

=============================================================
STRUCTUUR
=============================================================
Secties 1-7 zijn verplicht. Secties 8-10 zijn optioneel: verwijder de hele
sectie als niet van toepassing. Geen lege secties achterlaten.

=============================================================
L2-LINTER-CONTRACT (voor tooling die dit sjabloon valideert)
=============================================================
  R1  Alle verplichte H2-koppen (1 t/m 7) aanwezig in volgorde.
  R2  §1 bevat een "Kernbericht"-zin en minstens één contextalinea.
  R3  §2 bevat minstens één tabelrij onder de actoren-kop.
  R4  §3 bevat zowel "In scope" als "Niet in scope"; elk niet-scope-bullet
      bevat een waarom-clausule (separator " — ").
  R5  §4 bevat minstens drie genummerde stappen.
  R6  §5 bevat minstens drie tabelrijen.
  R7  §6 bevat minstens drie AC's met prefix AC-<slug>N; elke AC bevat
      een toetsbaar werkwoord uit: toont, produceert, faalt, blokkeert,
      is zichtbaar, levert, registreert, weigert, passeert, meldt,
      vermeldt, bevat.
  R8  §7 bevat minstens één "Raakt:"-regel.
  R9  Geen forbidden tokens buiten fenced code blocks (zie lijst boven).
  R10 Placeholders (<...>) zijn geldig in status=draft, blokkeren bij
      status=in-review of accepted.
  R11 Feature-slug is uniek over .ai/features/*/spec.md (geen twee
      specs delen dezelfde slug; .ai/features/.archive/ telt niet mee).
  R12 Feature-slug voldoet aan '^[a-z][a-z0-9-]{2,23}$' (3-24 tekens,
      kleine letters/cijfers/dash, start met letter).
-->

---

## 1. Doel en context **[verplicht]**

**Kernbericht (één zin):** <wat levert deze feature op voor wie, en waarom nu?>

<welk probleem lost dit op? welke bestaande flow raakt dit? welke aanleiding triggert dit werk?>

---

## 2. Actoren **[verplicht]**

| Actor | Rol | Toegang / recht |
|-------|-----|-----------------|
| <actor-naam> | <wat doet hij/zij/het met de feature?> | <eigenaar / lezer / beheerder / geen> |

<!--
Minstens één rij. Systemen en AI-agents tellen ook als actor wanneer zij
autonoom handelen. Eigenaarschap wordt hier genoemd, niet hoe het technisch
wordt afgedwongen.
-->

---

## 3. Scope **[verplicht]**

### In scope

- <gedrag dat deze feature expliciet dekt>

### Niet in scope

- <gedrag dat lijkt op in-scope maar bewust niet gedekt wordt> — <waarom niet, in één zin>

<!--
De waarom-clausule per uitsluiting is verplicht (separator " — ").
Niet-scope is geen restpost; elke uitsluiting voorkomt een latere aanname.
Leg bij gewijzigd gedrag vast of achterwaartse compatibiliteit (lopende runs,
bestaande data) in of buiten scope valt.
-->

---

## 4. Happy path **[verplicht]**

1. <actor> doet <actie>.
2. Systeem reageert met <resultaat>.
3. <volgende stap>.

<!--
Actieve stem. Minstens drie stappen.
Geen UI-woordkeuze ("klikt op X") tenzij de plek in de flow er structureel toe doet.
-->

---

## 5. Edge cases **[verplicht]**

| Situatie | Functioneel gewenst gedrag |
|----------|----------------------------|
| <beschrijf een scenario dat afwijkt van de happy path> | <gedrag> |
| <...> | <...> |
| <...> | <...> |

<!--
Minstens drie rijen. Edge cases zijn geen happy-path-varianten. Overwegingen
die vaak vergeten worden:
  - ontbrekende, wijzigende of ongeldige data
  - afbreken, time-out, retry
  - concurrency (parallelle acties op dezelfde entiteit)
  - RBAC-grensgevallen (eigenaar vs. niet-eigenaar)
  - levenscyclus: soft-delete, archivering, ontkoppelen
  - afhankelijkheid faalt of is afwezig
Niet elk onderwerp is relevant — benoem alleen wat van toepassing is.
-->

---

## 6. Acceptatiecriteria **[verplicht]**

- AC-<slug>1 — <onderwerp> toont <observatie> bij <trigger>.
- AC-<slug>2 — <actie> produceert <resultaat> binnen <grens>.
- AC-<slug>3 — <systeem> blokkeert <ongewenste toestand> en meldt <foutboodschap>.

<!--
Minstens drie AC's. Prefix AC-<slug>N maakt cross-document referenties
eenduidig (bv. "zie ai-multi-model-workflow AC-multimodel3").
Elk criterium eindigt in een toetsbare observatie: toont, produceert,
faalt, blokkeert, is zichtbaar, levert, registreert, weigert,
passeert, meldt, vermeldt, bevat.
Vermijd "werkt correct", "is gebruiksvriendelijk" — niet testbaar.
-->

---

## 7. Impact op bestaande flows en data **[verplicht]**

- **Raakt:** <bestaande features, entiteiten of flows die hierdoor veranderen>
- **Blokkeert:** <wat moet eerst af zijn voordat dit gebouwd kan worden?>
- **Blokkeert-door:** <wat wacht op dit werk?>
- **Effect op bestaande data:** <wat gebeurt er met reeds opgeslagen records, gegenereerde output of koppelingen?>
- **Effect op bestaande gebruikers:** <merken zij iets van deze wijziging? migratie nodig?>

<!--
Impact is geen afterthought. Ontbrekende impact-analyse is de meest
voorkomende oorzaak van productie-incidenten na feature-release.
Als een regel echt niet van toepassing is: expliciet "n.v.t." en waarom,
niet verwijderen.
-->

---

## 8. Validatie en randvoorwaarden **[optioneel]**

- **Precondities:** <wat moet waar zijn voordat de feature gestart kan worden?>
- **Invariants:** <welke eigenschappen blijven waar tijdens de hele flow?>
- **Postcondities:** <wat is gegarandeerd waar na afloop?>

<!--
Alleen vullen als de feature validatieregels heeft die buiten de AC vallen:
systeem-configuratie, feature-flag-staat, aanwezigheid van externe services,
consistency-regels tussen entiteiten.
-->

---

## 9. Toestandsmachine **[optioneel]**

Entiteit: <naam>

| Toestand | Betreedbaar vanuit | Exit naar | Actor die transitie triggert |
|----------|--------------------|-----------| -----------------------------|
| <start-toestand> | — (initial) | <...> | <...> |
| <...> | <...> | <...> | <...> |

Verboden overgangen: <som op welke paden expliciet niet mogen>.

<!--
Alleen vullen als deze feature een entiteit introduceert of wijzigt die een
eindige-toestandsmachine heeft. Hiermee worden onmogelijke overgangen
uitgesloten en fantoom-statussen voorkomen.
-->

---

## 10. Open punten **[optioneel]**

- **OP-<slug>-A** — <vraag die beantwoord moet worden voordat bouw start; wie beslist, wanneer?>
- **OP-<slug>-B** — <...>

<!--
Alleen vullen als er echte openstaande functionele keuzes zijn. Prefix
OP-<slug>-X consistent met AC-prefix. Bij status=accepted mogen hier
geen onbeantwoorde punten meer staan.
-->
