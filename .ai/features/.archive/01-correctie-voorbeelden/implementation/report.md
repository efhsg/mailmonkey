<!-- promptmanager-loop-run-trace run=506 -->
## Runspoor looprun #506

Dit runspoor vat het opgeslagen bewijs van looprun #506 in PromptManager samen. Het detailbewijs staat bij die run in PromptManager, met het runnummer als sleutel, voor zover bewaard en toegankelijk. Het spoor bevat geen controlelogs, prompts of streamuitvoer, bevat geen nieuw AI-oordeel en beoordeelt of wijzigt eerdere tekst in dit verslag niet.

### Run

- Runnummer: 506
- Keten: `Implementation`
- Branch: `delivery/run-506-01-correctie-voorbeelden` (bronbranch `main`)
- Gecontroleerde versie van de geaccepteerde release: inhoud `5924254e8be1`, spec `a6abe561f4dc`

### Release

- Releasecommit: `bff4d2d8d962`
- Mergecommit: `a2e6c0cb6b98`
- Gedeployde commit: `a2e6c0cb6b98`
- Back-upverwijzing: `previous main bceca4a`
- Eerdere releases, afwijzingen en terugdraaiingen in deze run: geen

### Controles

- Opdracht `sh scripts/check.sh`: uitkomst green, exitstatus 0, gecontroleerde versie inhoud `5924254e8be1`, spec `a6abe561f4dc`
- Opdracht `docker compose run --build --rm core`: uitkomst green, exitstatus 0, gecontroleerde versie inhoud `5924254e8be1`, spec `a6abe561f4dc`
- Eerdere controlerondes: 1

### Reviews

- Reviewronde 1: rol `Loop: Review`, provider `codex`, model aangevraagd `gpt-6.3-astra`, uitgevoerd gpt-6.3-astra, oordeel PASS, score 8, gecontroleerde versie inhoud `d8be151cf431`, spec `a6abe561f4dc`, bevindingen: 1
  - middel: Bij een FYI-mail met ‘factuur’ na het 120e teken van het onderwerp blijkt de bestaande Receipt-regel wel te gelden, maar geeft Sort now de correctie door het afgekorte logboekonderwerp toch als voorbeeld mee, waardoor Claude ook bij vergelijkbare bestelmails zonder factuur een verkeerd signaal krij…
  - Tegelijk met de controles (item #8874): controles green in 16 s, review in 38 s
- Reviewronde 2: rol `Loop: Review`, provider `codex`, model aangevraagd `gpt-6.3-astra`, uitgevoerd gpt-6.3-astra, oordeel PASS, score 9, gecontroleerde versie inhoud `5924254e8be1`, spec `a6abe561f4dc`, bevindingen: geen bevindingen
  - Tegelijk met de controles (item #8885): controles green in 17 s, review in 16 s

### Acceptatieproeven

- Versie `bff4d2d8d962`: AKKOORD

### Eigenaarsbesluiten

- 2026-12-12 20:52:44: beschermde paden geaccepteerd: `test/core.js`
- 2026-12-12 21:03:38: release geaccepteerd, archiveren gekozen
