# Inzichten: implementatieloop

- **Runner zonder dependencies.** `test/core-headless.mjs` stuurt de headless shell van het
  image `mcr.microsoft.com/playwright:v1.64.1-noble` via het DevTools-protocol met de
  ingebouwde WebSocket van Node 26; geen npm-pakketten. Het image COPY't alleen
  `inbox-app/index.html` en `test/` (`.dockerignore`), want bind mounts vanuit de
  PromptManager-container wijzen niet naar hostpaden.
- **Vaste sleutels van PromptManager.** De Loop leest de webpoort uit `.env` onder
  `AIMM_WEB_PORT` (`LoopAcceptanceEnvironment::WEB_PORT_KEY`); mailmonkey gebruikt die naam
  omdat de Loop-motor buiten scope is. De uitkomstregel moet
  ` DEPLOY GESLAAGD: <doel> op <sha>; back-up: <notitie>` zijn, in het nieuwste
  `artifacts/deploy-*.log`; een notitie die met "geen" of "niet gemaakt" begint, telt niet.
- **Release alleen op een branch die `main` bevat.** Dan krijgt `main` precies de
  gecontroleerde boom en is een controle na de merge overbodig; anders exit 3 (PromptManager:
  `base_moved`, de Loop merget `main` en controleert opnieuw).
- **Alleen een geslaagde release schrijft een deploylog.** Een log zonder uitkomstregel
  blokkeert elke volgende release.
- **Controleservice heet `core`, niet `test`.** `docker compose run --build --rm test` samen met
  `sh scripts/check.sh` activeert in PromptManager de AIMM-testdienstselector.
- **Projecttoelating.** `loop.projectIds` in `yii/config/params.php` van PromptManager is
  `[36, 37]` sinds 2026-12-11; Mailmonkey is project 37.
