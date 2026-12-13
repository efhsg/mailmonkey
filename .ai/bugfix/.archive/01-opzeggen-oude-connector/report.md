# Unsubscribe meldt "Outlook could not be reached" terwijl Outlook werkt

**Status:** open
**Doel:** de eigenaar leest bij een mislukte Unsubscribe wat er echt aan de hand is en wat hij moet doen, zodat hij niet denkt dat zijn mailbox onbereikbaar is.
**Vastgelegd:** 13 december 2026, eerste gebruik van Unsubscribe na publicatie van versie 7 en 8.

## Symptoom

- De eigenaar klikt in de Newsletter-lane op Unsubscribe bij een Outlook-nieuwsbrief, bijvoorbeeld van "Weekly Example".
- De app meldt: "Could not check how to unsubscribe from Weekly Example: Outlook could not be reached. Nothing was sent."
- Outlook werkt op dat moment wel: de app laadde de mail en Move, Archive en Mark as read werken.

## Oorzaak

1. Versie 7 gebruikt drie nieuwe tools van de lokale Outlook-connector (`get_unsubscribe`, `unsubscribe_one_click`, `send_unsubscribe_mail`). De bijgewerkte connector was geïnstalleerd, maar de Claude-app draaide nog de oude connector, die vóór de installatie gestart was. Die kent deze tools niet. Pas na een herstart van de Claude-app laadt de nieuwe connector (`.claude/config/publishing.md` → Outlook connector).
2. De app vertaalt de fout van zo'n onbekende tool met de algemene foutvertaling. Die geeft voor deze foutcodes geen tekst, en `unsubscribe` valt dan terug op "<account> could not be reached." (`inbox-app/index.html`, rond regel 894).
3. Welke foutcode de Claude-app precies stuurt voor een tool die de connector niet kent, is niet vastgesteld. De mock stuurt `server_not_connected` voor een onbekende tool.

## Gewenst gedrag

1. Mislukt een Unsubscribe-tool van Outlook omdat de connector de tool niet aanbiedt, terwijl Outlook in deze sessie wel antwoordt, dan zegt de melding dat de Outlook-connector op deze computer bijgewerkt is en dat de eigenaar de Claude-app moet herstarten om hem te laden. De melding zegt ook dat er niets verstuurd is.
2. Is Outlook echt niet bereikbaar, dan blijft de bestaande melding staan.
3. **Wat de eigenaar daarna ziet:** bij een verouderde connector de melding met "restart the Claude app"; na de herstart werkt Unsubscribe zoals in versie 7.

## Acceptatie

- In de acceptatieomgeving laat de mock `get_unsubscribe` eenmalig falen zoals een connector die de tool niet kent (`mock.failNext('get_unsubscribe', 'server_not_connected')`). De eigenaar klikt Unsubscribe bij een Outlook-nieuwsbrief. De melding vraagt de Claude-app te herstarten en zegt dat er niets verstuurd is; `window.mock` toont geen opzegverzoek en geen opzegmail.
- Daarna klikt de eigenaar opnieuw op Unsubscribe zonder fout van de mock. De aankondiging van versie 7 verschijnt zoals voorheen.

## Beschermde invarianten

- Zonder klik én bevestiging gaat er geen opzegverzoek of opzegmail weg (kernfunctie 1 en 2 uit `.claude/rules/testing.md`).
- Gmail-mail houdt zijn huidige route: bij een toolfout opent de app de mail in Gmail.
- De meting van mislukte acties telt de mislukte Unsubscribe zoals nu.

## Buiten deze opdracht

- De Claude-app automatisch herstarten of de connector zelf herladen — dat kan de pagina niet en hoort bij de eigenaar.
- Bij het openen controleren of de connector alle tools van de app heeft — een tweede route naast de foutmelding; eerst de melding zelf goed.
- Andere acties dan Unsubscribe — alleen versie 7 voegde nieuwe connectortools toe.

## Reparatie

**Oorzaak:** bij een fout van `get_unsubscribe` gebruikte `unsubscribe` de algemene foutvertaling `mcpProblem`. Die geeft voor `server_not_connected` en `server_not_found` geen tekst, dus viel de melding terug op "Outlook could not be reached.", ook als alleen de tool ontbrak.

**Wijziging:** nieuwe functie `staleTool` in `inbox-app/index.html`, alleen gebruikt waar `unsubscribe` de opzegroutes niet kan ophalen. Bij Outlook en de code `server_not_connected`, `server_not_found` of een `tool_error` met "unknown tool" vraagt de app Outlook één keer `whoami` (alleen lezen). Antwoordt Outlook, dan meldt de app dat de connector bijgewerkt is en dat de eigenaar de Claude-app moet herstarten; daarna staat er "Nothing was sent." Antwoordt Outlook niet, dan blijft de bestaande melding. Gmail, de meting van mislukte acties en de bevestiging vóór elk verzoek blijven ongewijzigd. Versie 9 staat bovenaan What's new.

**Wat laat zien dat het werkt:**
- `sh scripts/check.sh`: PASS app syntax, PASS connector syntax.
- `docker compose run --build --rm core`: 5/5 kernfuncties slagen.
- Eenmalig script in headless Chromium op de mock (niet in de repository), met de fixture "This week in tech":
  - alleen `get_unsubscribe` faalt met `server_not_connected`: de melding vraagt de Claude-app te herstarten en zegt "Nothing was sent."; geen aankondiging en 0 opzegverzoeken.
  - ook `whoami` faalt: "Outlook could not be reached. Nothing was sent."; 0 opzegverzoeken.
  - opnieuw klikken zonder fout: de aankondiging van versie 7 verschijnt; 0 opzegverzoeken vóór de bevestiging.
  - de meting telt beide mislukte pogingen als `server_not_connected`.
- `test/core.js` is niet aangepast: de bug raakt geen kernfunctie.
- De echte keuzes van Claude zijn niet getest; de mock vervangt Claude.
- Welke foutcode de echte Claude-app stuurt voor een onbekende tool, blijft onbekend. De fix dekt de twee codes voor een ontbrekende server en een `tool_error` met "unknown tool".

**Bevinding voor de acceptatie:** `test/core.js` vangt de drie opzegtools af vóór de mock. Daardoor werkt `mock.failNext('get_unsubscribe', 'server_not_connected')` in de acceptatieomgeving niet: de aankondiging verschijnt meteen. Om de eerste acceptatiestap uit te voeren, moet de mock-wrapper in `test/core.js` `failNext` respecteren. Dat is een beschermd pad dat dit rapport niet noemt, dus deze stap heeft het niet gewijzigd.

**Bestanden:** `inbox-app/index.html`, `.ai/bugfix/.archive/01-opzeggen-oude-connector/report.md` (alleen deze sectie).

<!-- promptmanager-loop-run-trace run=532 -->
### Runspoor looprun #532

Dit runspoor vat het opgeslagen bewijs van looprun #532 in PromptManager samen. Het detailbewijs staat bij die run in PromptManager, met het runnummer als sleutel, voor zover bewaard en toegankelijk. Het spoor bevat geen controlelogs, prompts of streamuitvoer, bevat geen nieuw AI-oordeel en beoordeelt of wijzigt eerdere tekst in dit verslag niet.

#### Run

- Runnummer: 532
- Keten: `Bugfix`
- Branch: `delivery/run-532-01-opzeggen-oude-connector` (bronbranch `main`)
- Gecontroleerde versie van de geaccepteerde release: inhoud `0a56d7dfa4b9`, spec `0ba436b9f046`

#### Release

- Releasecommit: `9ba3870772ad`
- Mergecommit: `aabe2e7b2d41`
- Gedeployde commit: `aabe2e7b2d41`
- Back-upverwijzing: `previous main a038cef`
- Eerdere releases, afwijzingen en terugdraaiingen in deze run: geen

#### Controles

- Opdracht `sh scripts/check.sh`: uitkomst green, exitstatus 0, gecontroleerde versie inhoud `0a56d7dfa4b9`, spec `0ba436b9f046`
- Opdracht `docker compose run --build --rm core`: uitkomst green, exitstatus 0, gecontroleerde versie inhoud `0a56d7dfa4b9`, spec `0ba436b9f046`
- Eerdere controlerondes: 0

#### Reviews

- Reviewronde 1: rol `Bugfix: Review`, provider `codex`, model aangevraagd `gpt-6.3-astra`, uitgevoerd gpt-6.3-astra, oordeel PASS, score 9, gecontroleerde versie inhoud `0a56d7dfa4b9`, spec `0ba436b9f046`, bevindingen: 1
  - laag: De acceptatieomgeving onderschept get\_unsubscribe vóór de mock en retourneert direct de opzegroutes, waardoor mock.failNext de voorgeschreven fout niet kan opwekken en de herstartmelding daar niet verifieerbaar is.
  - Tegelijk met de controles (item #9215): controles green in 26 s, review in 22 s

#### Acceptatieproeven

- Versie `9ba3870772ad`: AFKEUREN

#### Eigenaarsbesluiten

- 2026-12-13 17:42:07: release geaccepteerd
