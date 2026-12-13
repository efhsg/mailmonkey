# De melding na een opzegmail zegt niet of het gelukt is

**Status:** open
**Doel:** na een opzegmail weet de eigenaar meteen wat er gebeurd is, waar hij de mail terugvindt en wanneer hij kan merken of het opzeggen gewerkt heeft.
**Vastgelegd:** 13 december 2026, eerste opzegmail vanuit MailMonkey (versie 9).

## Symptoom

- De eigenaar zegt een nieuwsbrief op die alleen een mailto-adres aanbiedt, bijvoorbeeld van "Weekly Example".
- De app meldt: "Unsubscribe email for Weekly Example sent to unsubscribe-3f9c…-8103@s6.mailer.example from your Gmail account."
- Het lange technische adres zegt de eigenaar niets, en de melding zegt niet waar de mail staat of wat "verstuurd" betekent voor het opzeggen. De eigenaar vraagt zich af of het gelukt is.

## Oorzaak

De melding van de mailroute (`inbox-app/index.html`, rond regel 885) zet het volledige mailto-adres uit de header erin en stopt daar. Wat de eigenaar daarna kan controleren, staat er niet in.

## Gewenst gedrag

1. Na een verstuurde opzegmail noemt de melding de afzender, het account waarvan de mail ging, dat de mail in Verzonden van dat account staat, en dat de afzender het opzeggen meestal binnen een paar dagen verwerkt.
2. De melding toont van het adres hooguit het domein, niet het volledige mailto-adres.
3. **Wat de eigenaar daarna ziet:** bijvoorbeeld "Unsubscribe email sent to Weekly Example (mailer.example) from your Gmail account. It is in your Sent folder; senders usually stop within a few days."

## Acceptatie

- In de acceptatieomgeving laat `mock.failNext('unsubscribe_one_click', 'tool_error', 1, 'The sender did not answer the one-click request.')` de one-click route van "This week in tech" falen. De eigenaar klikt Unsubscribe en bevestigt; de app meldt dat one-click niet lukte en kondigt de opzegmail aan. De eigenaar bevestigt opnieuw. De melding noemt de afzender, het account, Verzonden en "a few days", en bevat het volledige mailto-adres niet.
- `window.mock` toont precies één opzegmail.

## Beschermde invarianten

- Er gaat niets weg zonder klik en bevestiging van de aankondiging (kernfunctie 1 en 2 uit `.claude/rules/testing.md`).
- De aankondiging vóór het versturen blijft het doeladres noemen, zodat de eigenaar weet waarheen de mail gaat.
- De meldingen van de one-click route en de pagina-route blijven gelijk.

## Buiten deze opdracht

- Later controleren of er nog nieuwsbrieven van die afzender komen — buiten de invloed van de app; de oorspronkelijke opzegspec sloot dit al uit.
- Een overzicht van verstuurde opzeggingen — de app bewaart niets over opzeggingen.

## Reparatie

**Oorzaak:** `unsubDo` in `inbox-app/index.html` zette voor de mailroute het volledige adres uit `A.unsubMail` in de melding en zei niets over Verzonden of de verwerkingstijd.

**Wijziging:** alleen de melding van de mailroute in `unsubDo`. Die toont nu de afzender, van het adres alleen het deel na `@` (zonder `?…`), het account, dat de mail in Verzonden staat en dat afzenders meestal binnen een paar dagen stoppen. Bijvoorbeeld: "Unsubscribe email sent to Weekly Example (s6.mailer.example) from your Gmail account. It is in your Sent folder; senders usually stop within a few days." Het domein is het volledige domein na `@`; de app raadt geen registreerbaar domein. De aankondiging (`unsubText`) blijft het volledige doeladres noemen. De meldingen van de one-click- en de paginaroute zijn ongewijzigd. Versie 10 staat bovenaan What's new.

**Bewijs:** `sh scripts/check.sh` geeft PASS voor de app- en connectorsyntax. Geen kernfunctie verandert: er gaat nog steeds pas iets weg na klik en bevestiging, en `test/core.js` controleert de tekst van deze melding niet. Daarom heeft deze stap geen beschermd pad aangepast. Deze stap heeft de mock-suite en de acceptatiestap niet zelf uitgevoerd. De echte keuzes van Claude zijn niet getest.

**Bestanden:** `inbox-app/index.html`, `.ai/bugfix/.archive/03-opzegmail-melding/report.md`.

<!-- promptmanager-loop-run-trace run=539 -->
### Runspoor looprun #539

Dit runspoor vat het opgeslagen bewijs van looprun #539 in PromptManager samen. Het detailbewijs staat bij die run in PromptManager, met het runnummer als sleutel, voor zover bewaard en toegankelijk. Het spoor bevat geen controlelogs, prompts of streamuitvoer, bevat geen nieuw AI-oordeel en beoordeelt of wijzigt eerdere tekst in dit verslag niet.

#### Run

- Runnummer: 539
- Keten: `Bugfix`
- Branch: `delivery/run-539-03-opzegmail-melding` (bronbranch `main`)
- Gecontroleerde versie van de geaccepteerde release: inhoud `c140cab1835c`, spec `081313aa987b`

#### Release

- Releasecommit: `7723981f6177`
- Mergecommit: `c52c97ff237a`
- Gedeployde commit: `c52c97ff237a`
- Back-upverwijzing: `previous main ad05ebc`
- Eerdere releases, afwijzingen en terugdraaiingen in deze run: geen

#### Controles

- Opdracht `sh scripts/check.sh`: uitkomst green, exitstatus 0, gecontroleerde versie inhoud `c140cab1835c`, spec `081313aa987b`
- Opdracht `docker compose run --build --rm core`: uitkomst green, exitstatus 0, gecontroleerde versie inhoud `c140cab1835c`, spec `081313aa987b`
- Eerdere controlerondes: 0

#### Reviews

- Reviewronde 1: rol `Bugfix: Review`, provider `codex`, model aangevraagd `gpt-6.3-astra`, uitgevoerd gpt-6.3-astra, oordeel PASS, score 10, gecontroleerde versie inhoud `c140cab1835c`, spec `081313aa987b`, bevindingen: geen bevindingen
  - Tegelijk met de controles (item #9265): controles green in 25 s, review in 15 s

#### Acceptatieproeven

- Versie `7723981f6177`: AKKOORD

#### Eigenaarsbesluiten

- 2026-12-13 20:12:54: release geaccepteerd
