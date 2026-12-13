# Functionele specificatie: nieuwsbrief opzeggen

**Feature-map:** `.ai/features/.archive/07-nieuwsbrief-opzeggen/`
**Status:** accepted
**Feature-slug:** opzeggen
**Aangemaakt:** 2026-12-12

---

## 1. Doel en context **[verplicht]**

**Kernbericht (één zin):** De eigenaar klikt bij een nieuwsbrief op Unsubscribe, ziet wat MailMonkey gaat doen, bevestigt, en MailMonkey zegt op, zodat die nieuwsbrief niet elke week opnieuw sorteer- en archiveerwerk kost.

Nieuwsbrieven zijn de grootste stroom ongelezen mail. Archiveren en opruimregels verwerken ze steeds opnieuw; opzeggen werkt aan de bron. De eigenaar wil daarvoor niet naar Gmail of Outlook.com: één klik in de Newsletter-lane, en MailMonkey regelt het. Omdat opzeggen niet terug kan, kondigt MailMonkey eerst kort aan wat er precies gaat gebeuren en voert het pas uit na bevestiging, net als bij Send (`owner-needs.md` 1).

Afzenders geven hun opzegroute in de mailheaders `List-Unsubscribe` (RFC 2369) en `List-Unsubscribe-Post` (RFC 8058). MailMonkey volgt die route; wat de afzender niet aanbiedt, doet MailMonkey niet.

Bron: `analysis.md` in deze map; backlogpunt A1 in `.ai/design/FEATURES.md`.

---

## 2. Actoren **[verplicht]**

| Actor | Rol | Toegang / recht |
|-------|-----|-----------------|
| Eigenaar | Kiest per nieuwsbrief om op te zeggen | eigenaar |
| MailMonkey (de app) | Leest de opzegroute van de aangeklikte mail, kondigt die aan en voert die uit | handelt alleen na klik en bevestiging van de eigenaar |
| Outlook-connector | Levert de opzegheaders van Outlook-mail, verstuurt het one-click verzoek en de opzegmail | lokaal, op de computer van de eigenaar |
| Gmail-connector | Levert de ruwe Gmail-mail, waarin de opzegheaders staan, en verstuurt de opzegmail | officiële connector |
| Afzender van de nieuwsbrief | Ontvangt het opzegverzoek | geen |

---

## 3. Scope **[verplicht]**

### In scope

- Een Unsubscribe-knop bij elke mail in de Newsletter-lane, behalve bij beschermde afzenders.
- Bij de klik controleert MailMonkey de opzegheaders van die mail en kiest de eerste route die de afzender aanbiedt:
  1. one-click verzoek, alleen bij Outlook-mail, als de mail one-click ondersteunt met een https-adres;
  2. opzegmail naar het mailto-adres, met onderwerp en tekst uit dat adres als die erin staan;
  3. bij Outlook-mail de opzegpagina openen in een nieuw tabblad; bij Gmail-mail de mail openen in Gmail, waar Gmails eigen opzegknop staat.
- Een korte aankondiging vóór het uitvoeren: welke route, naar welk adres of welke afzender, vanaf welk account, en dat het niet terug kan. Pas na bevestiging voert MailMonkey de route uit; Cancel laat alles zoals het was.
- Een melding na het uitvoeren die zegt wat er gebeurde: opgezegd, opzegmail verstuurd, rond af op de pagina of in Gmail, of geen opzegroute.
- De opzegmail gaat vanaf het account waarop de nieuwsbrief binnenkwam.

### Niet in scope

- Voorstellen welke nieuwsbrieven weg kunnen — eerst de basis; dit kan later op de verwerkingskeuzes per afzender.
- Een overzicht van alle abonnementen — Gmail en Outlook.com hebben er zelf een; YAGNI.
- Controleren of er na opzeggen nog mail komt — buiten onze invloed; de eigenaar ziet het vanzelf.
- De mail archiveren of als gelezen markeren na opzeggen — dat blijft een eigen klik op de bestaande knoppen.
- Opzeggen buiten de Newsletter-lane — een verkeerd gesorteerde nieuwsbrief zet de eigenaar eerst met Change category in Newsletter.
- One-click opzeggen bij Gmail-mail — dat kan alleen een lokale connector; Gmails eigen opzegknop doet het al, dus route 3 opent de mail daar (KISS).
- Opzeggen voor meerdere mails tegelijk — elke opzegging kan niet terug, dus één bewuste klik per nieuwsbrief.
- Undo — een verstuurd opzegverzoek kan MailMonkey niet terugdraaien.
- De opzegheaders naar Claude sturen — niet nodig; de app leest ze zelf, zodat mail data blijft (`owner-needs.md` 3).

---

## 4. Happy path **[verplicht]**

1. De eigenaar opent de Newsletter-lane en ziet bij een nieuwsbrief de knop Unsubscribe.
2. De eigenaar klikt op Unsubscribe.
3. MailMonkey haalt de opzegheaders van die mail op en ziet dat de afzender one-click ondersteunt.
4. MailMonkey kondigt aan: "Unsubscribe from <afzender>? MailMonkey sends a one-click unsubscribe request to <domein>. This cannot be undone."
5. De eigenaar bevestigt.
6. MailMonkey stuurt het one-click verzoek naar de afzender.
7. MailMonkey meldt "Unsubscribed from <afzender>." zonder Undo-knop.
8. De nieuwsbrief blijft in de lane staan; de eigenaar archiveert hem met de bestaande knoppen als hij wil.

---

## 5. Edge cases **[verplicht]**

| Situatie | Functioneel gewenst gedrag |
|----------|----------------------------|
| Geen one-click, wel een mailto-adres | MailMonkey verstuurt de opzegmail en meldt naar welk adres. |
| Outlook-mail met alleen een https-adres zonder one-click | MailMonkey opent de pagina in een nieuw tabblad en meldt dat de eigenaar daar afrondt. |
| Gmail-mail zonder mailto-adres | MailMonkey opent de mail in Gmail en meldt dat de eigenaar daar met Gmails opzegknop afrondt. |
| Geen opzegheaders | MailMonkey meldt dat deze nieuwsbrief geen opzegroute meegeeft; er gaat niets weg. |
| Afzender weigert het one-click verzoek of reageert niet | MailMonkey meldt dat opzeggen niet lukte en kondigt de volgende route uit de header aan, als die er is; die gaat pas na een nieuwe bevestiging. |
| Eigenaar kiest Cancel in de aankondiging | Er gaat niets weg en er verandert niets. |
| Connector niet bereikbaar | MailMonkey meldt de fout; er gaat niets weg. |
| Gmail levert de ruwe mail niet (bijvoorbeeld bij bijlagen of ingebedde afbeeldingen) | MailMonkey opent de mail in Gmail, waar Gmails eigen opzegknop staat, en meldt dat; er gaat niets weg. |
| Afzender staat op de lijst beschermde afzenders | Geen Unsubscribe-knop. |
| Dubbelklik op Unsubscribe of op de bevestiging | Er verschijnt één aankondiging en er gaat één verzoek weg. |
| Header bevat een adres dat geen https of mailto is | MailMonkey negeert dat adres. |

---

## 6. Acceptatiecriteria **[verplicht]**

- AC-opzeggen1 — De Newsletter-lane toont een Unsubscribe-knop bij elke mail, behalve bij beschermde afzenders.
- AC-opzeggen2 — Zonder klik op Unsubscribe én bevestiging van de aankondiging produceert MailMonkey geen opzegverzoek, geen opzegmail en opent het geen pagina.
- AC-opzeggen3 — Vóór het uitvoeren toont MailMonkey een aankondiging met de route, het doeladres of de afzender, het account en dat het niet terug kan.
- AC-opzeggen4 — Na bevestiging levert een Outlook-mail met one-click en https-adres precies één one-click verzoek naar dat adres.
- AC-opzeggen5 — Na bevestiging levert een mail zonder one-click maar met mailto-adres één opzegmail naar alleen dat adres, vanaf het account van de nieuwsbrief.
- AC-opzeggen6 — Zonder mailto-adres opent MailMonkey na bevestiging bij Outlook-mail de opzegpagina en bij Gmail-mail de mail in Gmail, en meldt dat de eigenaar daar afrondt.
- AC-opzeggen7 — Een klik op een mail zonder opzegheaders meldt meteen dat er geen opzegroute is, zonder aankondiging, en verstuurt niets.
- AC-opzeggen8 — Na het uitvoeren vermeldt de melding de gebruikte route en de afzender, en toont geen Undo-knop.
- AC-opzeggen9 — Een mislukt verzoek meldt de fout en verplaatst, archiveert of markeert de mail niet.
- AC-opzeggen10 — Geen enkel verzoek aan Claude bevat de opzegheaders.

---

## 7. Impact op bestaande flows en data **[verplicht]**

- **Raakt:** de Newsletter-lane (nieuwe knop), de bestaande bevestigingsvraag (zoals bij Send), de melding onderaan (nieuwe variant zonder Undo), de Outlook-connector (headers lezen, one-click verzoek, losse mail versturen), het gebruik van de Gmail-connector, kerntest 1 (ook deze actie alleen na klik en bevestiging).
- **Blokkeert:** n.v.t.; alle open punten zijn beslist.
- **Blokkeert-door:** n.v.t.
- **Effect op bestaande data:** n.v.t.; MailMonkey bewaart niets over opzeggingen.
- **Effect op bestaande gebruikers:** de eigenaar installeert de bijgewerkte Outlook-connector opnieuw; het recht om te versturen heeft de connector al.
