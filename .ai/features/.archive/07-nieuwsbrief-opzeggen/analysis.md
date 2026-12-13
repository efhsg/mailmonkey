# Analyse: nieuwsbrief opzeggen

**Feature-map:** `.ai/features/.archive/07-nieuwsbrief-opzeggen/`
**Status:** analyse, voorloper van de spec
**Aangemaakt:** 2026-12-12
**Bron:** strategisch intakegesprek met de eigenaar; backlogpunt A1 in `.ai/design/FEATURES.md`

---

## 1. Kern

De eigenaar klikt bij een nieuwsbrief op Unsubscribe, ziet een korte aankondiging, bevestigt, en MailMonkey zegt op. MailMonkey kiest zelf hoe; de eigenaar hoeft alleen af te ronden als de afzender geen andere weg biedt dan een webpagina.

Waarde: opzeggen werkt aan de bron. Archiveren en opruimregels verwerken de nieuwsbrief elke week opnieuw; een opzegging scheelt dat werk blijvend, voor Outlook.com en Gmail vanuit één Newsletter-lane.

## 2. Besluiten uit de intake

| # | Besluit | Reden |
|---|---------|-------|
| B1 | MailMonkey verstuurt het opzegverzoek zelf | De eigenaar wil dat MailMonkey het regelt, niet alleen een link tonen |
| B2 | Na de klik kondigt MailMonkey kort aan wat er precies gebeurt; uitvoeren pas na bevestiging | Opzeggen kan niet terug; de eigenaar wil weten wat er gebeurt (herzien op 2026-12-12) |
| B3 | Geen extra beveiligingsontwerp | Laag risico: het gaat om nieuwsbrieven opzeggen |
| B4 | Buiten scope: selectievoorstellen, abonnementenoverzicht, nacontrole of er nog mail komt, archiveren na opzeggen | YAGNI; kan later op basis van de verwerkingskeuzes per afzender |

## 3. Hoe MailMonkey opzegt

Afzenders geven hun opzegroute in de header `List-Unsubscribe` (RFC 2369); one-click staat in `List-Unsubscribe-Post` (RFC 8058). MailMonkey kiest de eerste route die werkt:

1. **One-click:** heeft de mail `List-Unsubscribe-Post: List-Unsubscribe=One-Click` en een `https`-adres, dan stuurt MailMonkey een POST naar dat adres. Klaar.
2. **Opzegmail:** heeft de header een `mailto:`-adres, dan stuurt MailMonkey een mail naar dat adres, met het onderwerp en de tekst uit dat adres als die erin staan. Klaar.
3. **Opzegpagina:** heeft de header alleen een `https`-adres, dan opent MailMonkey die pagina in een nieuw tabblad en meldt dat de eigenaar daar afrondt.
4. **Geen header:** MailMonkey meldt dat deze nieuwsbrief geen opzegroute meegeeft.

De headers worden pas opgehaald bij de klik. Zo blijft het laden van de inbox even snel, en is er geen extra veld per mail nodig.

De headerwaarden gaan niet naar Claude; de app leest ze zelf. Daarmee blijft mail data (`owner-needs.md` 3).

## 4. Wat er al is en wat ontbreekt

| Onderdeel | Nu | Nodig |
|-----------|----|-------|
| Outlook: headers lezen | `get_message` selecteert geen headers (`outlook-connector/outlook_mcp.py`) | `internetMessageHeaders` meevragen, of een kleine leestool die alleen de twee opzegheaders teruggeeft |
| Outlook: opzegmail | Recht `Mail.Send` staat al in `SCOPES`; er is alleen `send_draft` voor antwoorden | Tool die een nieuwe mail naar het opzegadres verstuurt (Graph `sendMail`) |
| One-click POST | Geen tool; de connector gebruikt al `httpx` | Tool die één POST doet met body `List-Unsubscribe=One-Click` |
| Gmail: headers lezen | De app gebruikt `get_message` met `MINIMAL` en `PLAIN_TEXT` | **Onbekend** of de Gmail-connector headers teruggeeft (V1) |
| Gmail: opzegmail | `create_draft` (met `to`) en `send_message` bestaan al | Concept naar het opzegadres maken en versturen, zonder `replyToMessageId`; **onbekend** of dat veld optioneel is (V2) |
| Opzegpagina openen | De app opent al links met `target="_blank"` ("Open in …") | Niets nieuws |
| Beschermde afzenders | `isProtected(m)` bestaat | Geen Unsubscribe-knop bij beschermde afzenders |

## 5. Past het bij wat de eigenaar nodig heeft

- **Klik eerst (`owner-needs.md` 1):** er gebeurt niets zonder klik en bevestiging. Kerntest 1 moet ook deze actie dekken: zonder bevestiging geen POST en geen opzegmail.
- **Geen Undo:** opzeggen is de enige actie in MailMonkey die niet terug kan. De toast na opzeggen toont daarom geen Undo-knop; kerntest 5 geldt niet voor deze actie. Dat moet in de spec staan.
- **Versturen:** kerntest 2 gaat over antwoorden. De opzegmail is een nieuwe verzendroute, maar alleen naar het adres uit de header van de mail waarop geklikt is.
- **Termijnen (`owner-needs.md` 5):** geen knop bij beschermde afzenders, zodat een bank-, verzekeraar- of overheidskanaal niet per ongeluk dichtgaat.

## 6. Waar de knop staat

**Advies:** alleen in de Newsletter-lane, bij elke mail; de headercheck volgt bij de klik. Een verkeerd gesorteerde nieuwsbrief zet de eigenaar eerst met Change category in Newsletter.

De knop staat niet direct naast Read & archive, omdat opzeggen niet terug kan en een misklik daar het duurst is.

## 7. Open vragen

| # | Vraag | Advies | Wie |
|---|-------|--------|-----|
| V1 | Geeft de Gmail-connector de headers `List-Unsubscribe` en `List-Unsubscribe-Post` terug? | Beantwoord: alleen via de ruwe mail; lukt dat niet, dan opent MailMonkey de mail in Gmail (spec §5) | Eigenaar, 2026-12-12 |
| V2 | Kan `create_draft` van de Gmail-connector een losse mail maken zonder `replyToMessageId`? | Beantwoord: ja, volgens de documentatie van de Gmail-connector; niet live getest | Eigenaar, 2026-12-12 |
| V3 | Wie doet de one-click POST voor Gmail-mail? | Beantwoord: niemand; Gmail-mail gebruikt de opzegmail of opent de mail in Gmail (KISS) | Eigenaar, 2026-12-12 |
| V4 | Hoeveel nieuwsbrieven van de eigenaar hebben one-click? | Niet blokkerend; route 2 en 3 vangen de rest op | Blijkt bij gebruik |

## 8. Risico's

- Een afzender accepteert het verzoek en blijft toch mailen. Buiten onze controle; de eigenaar kan dan een regel naar Newsletter of een opruimregel gebruiken.
- Een opzegverzoek naar een spamafzender bevestigt dat het adres bestaat. Klein risico in de Newsletter-lane; niet verder afdekken (B3).

## 9. Vervolg

Spec schrijven in `.ai/features/.archive/07-nieuwsbrief-opzeggen/spec.md`. Begin met V1 en V2 in de desktop-app, omdat die bepalen of Gmail in de eerste versie meedoet.
