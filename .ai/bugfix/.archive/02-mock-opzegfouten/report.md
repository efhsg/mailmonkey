# De testomgeving kan geen fout van een opzegtool nadoen

**Status:** open
**Doel:** een acceptatietest kan laten zien wat de eigenaar ziet als een opzegtool van Outlook faalt, zodat een fix aan Unsubscribe in de lus zelf bewezen wordt in plaats van alleen in een los script van de bouwer.
**Vastgelegd:** 13 december 2026, bugfixlus 532 (bevinding R1-F1 van review en acceptatietest).

## Symptoom

- In bugfixlus 532 vroeg de acceptatie: `mock.failNext('get_unsubscribe', 'server_not_connected')`, daarna Unsubscribe bij de Outlook-nieuwsbrief "This week in tech".
- De app kreeg de fout nooit: de aankondiging van versie 7 verscheen meteen en de gevraagde fout bleef onverbruikt in `mock.state.failures` staan.
- Daardoor kon de acceptatietest de herstartmelding van versie 9 niet zien en meldde stap 1 als afwijking.

## Oorzaak

1. `test/mock-claude.js` heeft geen opzegtools. `test/core.js` voegt ze toe door `callTool` te omwikkelen (rond regel 26–37) en beantwoordt `get_unsubscribe`, `unsubscribe_one_click` en `send_unsubscribe_mail` zelf, zonder de mock aan te roepen.
2. Alleen de mock kijkt naar `failNext` (`test/mock-claude.js`, rond regel 63). Een fout die de eigenaar of een acceptatietest voor een opzegtool klaarzet, wordt dus nooit gebruikt.
3. `test/serve.py` laadt `test/core.js` op elke pagina, ook in de acceptatieomgeving; het geldt dus niet alleen voor de kernsuite.

## Gewenst gedrag

1. `mock.failNext` werkt voor de drie opzegtools net als voor elke andere tool: de volgende aanroep faalt met de gevraagde code en tekst, daarna antwoordt de tool weer normaal.
2. Zonder klaargezette fout antwoorden de opzegtools zoals nu: dezelfde opzegheaders voor "This week in tech" (ol-6), geen headers voor andere mail, en een geslaagd opzegverzoek of opzegmail. `window.mock` legt aanroepen en opzegverzoeken vast zoals nu.
3. **Wat de eigenaar daarna ziet:** in de acceptatieomgeving geeft een klaargezette fout op een opzegtool de melding die de app voor die fout heeft, zoals de herstartmelding van versie 9.

## Acceptatie

- In de acceptatieomgeving: `mock.failNext('get_unsubscribe', 'server_not_connected')`, daarna klikt de eigenaar Unsubscribe bij "This week in tech". De melding vraagt de Claude-app te herstarten en zegt dat er niets verstuurd is; `window.mock` toont geen opzegverzoek en geen opzegmail.
- Daarna klikt de eigenaar opnieuw op Unsubscribe zonder klaargezette fout. De aankondiging van versie 7 verschijnt; na Cancel staat er geen opzegverzoek in `window.mock`.

## Beschermde invarianten

- De kernsuite slaagt met 5/5, met dezelfde controles als nu; kernfunctie 1 blijft controleren dat er zonder klik en bevestiging geen opzegverzoek weggaat.
- `inbox-app/index.html` verandert niet; daarom krijgt deze reparatie geen nieuwe versie in What's new.
- De mock gebruikt alleen verzonnen mail en verzonnen adressen.
- Deze reparatie mag `test/core.js` en `test/mock-claude.js` wijzigen; andere beschermde paden blijven gelijk.

## Buiten deze opdracht

- De foutcode die de echte Claude-app stuurt voor een tool die de connector niet kent — die blijft onbekend tot hij in het echt optreedt; de mock bootst alleen na.
- Nieuwe fixtures of extra controles in de kernsuite — de bug gaat over het nadoen van fouten, niet over meer dekking.

## Reparatie

**Oorzaak:** de drie opzegtools zaten niet in de mock zelf. `test/core.js` ving ze vooraf af in een omwikkeling van `callTool` en antwoordde zonder de mock te raadplegen, dus `state.failures` werd voor deze tools nooit gelezen.

**Wijziging:**
- `test/mock-claude.js`: `get_unsubscribe`, `unsubscribe_one_click` en `send_unsubscribe_mail` staan nu als gewone tools in de Outlook-server van de mock, met dezelfde antwoorden als voorheen (opzegheaders alleen voor ol-6 "This week in tech", een geslaagd opzegverzoek, een opzegmail naar `leave@unsub.weekly.example`). De twee opzegacties staan in `WRITES`. Ze lopen zo door hetzelfde pad als elke andere tool: aanroep vastleggen, `failNext` toepassen, schrijfactie vastleggen.
- `test/core.js`: de omwikkeling van `callTool` en de constante `UNSUB` zijn weg; de controles zelf zijn niet veranderd.
- `inbox-app/index.html` is niet gewijzigd, dus geen nieuwe versie.

**Bewijs:**
- `sh scripts/check.sh`: PASS app syntax, PASS connector syntax.
- `docker compose run --build --rm core`: 5/5 kernfuncties slagen. Kernfunctie 1 meldt nog steeds 0 opzegverzoeken bij klik en Cancel en 1 na bevestiging.
- Een los Node-script laadde `test/fixtures.js` en `test/mock-claude.js`. Daarin faalde de volgende aanroep na `mock.failNext(tool, 'server_not_connected')` voor elk van de drie tools met `server_not_connected`, en de aanroep daarna gaf weer het normale antwoord. Andere mail kreeg `{}`. Een mislukte aanroep kwam niet in `mock.writes`.
- Het scenario uit Acceptatie in de browser (herstartmelding, daarna de aankondiging van versie 7) heeft deze stap niet gedraaid; dat blijft open. Claudes echte keuzes zijn niet getest: de mock bootst Claude na.

**Bestanden:** `test/mock-claude.js`, `test/core.js`, `.ai/bugfix/.archive/02-mock-opzegfouten/report.md`.

<!-- promptmanager-loop-run-trace run=534 -->
### Runspoor looprun #534

Dit runspoor vat het opgeslagen bewijs van looprun #534 in PromptManager samen. Het detailbewijs staat bij die run in PromptManager, met het runnummer als sleutel, voor zover bewaard en toegankelijk. Het spoor bevat geen controlelogs, prompts of streamuitvoer, bevat geen nieuw AI-oordeel en beoordeelt of wijzigt eerdere tekst in dit verslag niet.

#### Run

- Runnummer: 534
- Keten: `Bugfix`
- Branch: `delivery/run-534-02-mock-opzegfouten` (bronbranch `main`)
- Gecontroleerde versie van de geaccepteerde release: inhoud `a6af78d56f43`, spec `eb4748302923`

#### Release

- Releasecommit: `08c29dab088f`
- Mergecommit: `65d97a2e7f62`
- Gedeployde commit: `65d97a2e7f62`
- Back-upverwijzing: `previous main 53900ab`
- Eerdere releases, afwijzingen en terugdraaiingen in deze run: geen

#### Controles

- Opdracht `sh scripts/check.sh`: uitkomst green, exitstatus 0, gecontroleerde versie inhoud `a6af78d56f43`, spec `eb4748302923`
- Opdracht `docker compose run --build --rm core`: uitkomst green, exitstatus 0, gecontroleerde versie inhoud `a6af78d56f43`, spec `eb4748302923`
- Eerdere controlerondes: 0

#### Reviews

- Reviewronde 1: rol `Bugfix: Review`, provider `codex`, model aangevraagd `gpt-6.3-astra`, uitgevoerd gpt-6.3-astra, oordeel PASS, score 10, gecontroleerde versie inhoud `a6af78d56f43`, spec `eb4748302923`, bevindingen: geen bevindingen
  - Tegelijk met de controles (item #9227): controles green in 25 s, review in 21 s

#### Acceptatieproeven

- Versie `08c29dab088f`: AKKOORD

#### Eigenaarsbesluiten

- 2026-12-13 17:47:05: beschermde paden geaccepteerd: `test/core.js`, `test/mock-claude.js`
- 2026-12-13 17:49:55: release geaccepteerd
