# Inbox Manager: geparkeerde features

Backlog om later punt voor punt te beoordelen. Per punt: wat het is, waarom, of het kan met de huidige koppelingen, en een grove inschatting van het werk.

**Werk:** S = klein (uurtje), M = middel (een middag), L = groot (meerdere sessies)
**Besluit:** vul in met ✅ bouwen, ⏸️ later, ❌ niet doen

Bronnen staan onderaan. De meeste vergelijkingen komen van makers van zulke tools; onafhankelijk onderzoek naar wat gebruikers echt gebruiken is schaars.

---

## A. Inbox opruimen

### A1. Nieuwsbrieven opruimen per afzender
- **Wat:** overzicht "deze 20 afzenders mailen je het meest", per afzender: alles archiveren, voortaan automatisch archiveren, of afmelden.
- **Waarom:** bij veel tools standaard (Inbox Zero, SaneBox, Clean Email). Snelste winst bij ~1.400 ongelezen in Gmail (~575 in Promoties).
- **Kan het?** Archiveren en markeren: ja. Afmelden: de connectors kunnen dat niet zelf; de app kan de afmeldlink uit de mail tonen, jij klikt.
- **Werk:** M
- **Besluit:**

### A2. Regels die iets doen
- **Wat:** regels als "altijd archiveren", "altijd naar Job", "altijd als gelezen markeren", per afzender of categorie. Nu sturen regels alleen het sorteren.
- **Waarom:** Shortwave, Inbox Zero en Superhuman (Auto Labels) bieden regels in gewone taal die acties uitvoeren.
- **Kan het?** Ja, met de bestaande acties (lezen, archiveren, verplaatsen).
- **Werk:** M
- **Besluit:**

### A3. Leren van correcties
- **Wat:** zet jij een mail met de hand in een andere categorie of map, dan stelt de app voor: "Wil je dit voortaan altijd zo?" en maakt er een regel van.
- **Waarom:** vermindert verkeerde indeling; bouwt voort op A2.
- **Kan het?** Ja.
- **Werk:** S (na A2)
- **Besluit:** ✅ gebouwd (10 dec 2026): na een correctie (Change category of Move naar een andere map) stelt Claude een regel voor (afzender, domein of tekstregel) met "Add rule" / "Not now".

### A4. Read & archive per mail
- **Wat:** dezelfde gecombineerde actie als "Read & archive all", maar voor één mail.
- **Waarom:** jij doet meestal beide; nu twee klikken per mail.
- **Kan het?** Ja.
- **Werk:** S
- **Besluit:** ✅ gebouwd (10 dec 2026): knop "Read & archive" bovenaan elke mail, één Undo voor beide.

### A5. Koude acquisitie apart
- **Wat:** eigen categorie voor ongevraagde verkoopmail, eventueel wekelijks gebundeld.
- **Waarom:** één tool zet koude acquisitie in een wekelijkse samenvatting in plaats van in de inbox.
- **Kan het?** Ja, als extra categorie (zoals Job).
- **Werk:** S
- **Besluit:**

---

## B. Niets meer missen

### B1. Opvolgen: "wacht op antwoord"
- **Wat:** bakje met mails die jij stuurde en waarop na X dagen geen antwoord kwam, met één klik een concept-herinnering.
- **Waarom:** Superhuman (Auto Reminders) en Inbox Zero (Reply Zero) noemen dit een kernfunctie.
- **Kan het?** Gmail: ja (verzonden mail + gesprekken lezen). Outlook: ja, verzonden mail lezen kan al; gesprekken controleren vraagt mogelijk een kleine uitbreiding van de connector.
- **Werk:** M
- **Besluit:**

### B2. Dagelijks overzicht
- **Wat:** 's ochtends een korte samenvatting: wat is belangrijk, wat wacht op jou, wat kan liggen.
- **Waarom:** Superhuman en SaneBox bieden een dagelijkse samenvatting.
- **Kan het?** Ja in de app (bij openen). Automatisch op een vast tijdstip vraagt een geplande taak in Claude.
- **Werk:** S (in de app) / M (gepland)
- **Besluit:**

### B3. Mail later terug laten komen (snooze)
- **Wat:** mail tijdelijk wegzetten en op een gekozen moment terug in de inbox.
- **Waarom:** veel mailprogramma's hebben dit (Boomerang).
- **Kan het?** Beperkt: de Gmail-connector heeft geen snooze. Na te bootsen met een label + herinnering in de app, maar dan werkt het alleen als de app open is.
- **Werk:** M
- **Besluit:**

### B4. Automatisch sorteren
- **Wat:** sorteren bij openen van de app of elke X minuten, zonder op Sort now te klikken.
- **Waarom:** minder handwerk.
- **Kan het?** Ja, zolang de app open is. Let op Claude-gebruik.
- **Werk:** S
- **Besluit:**

---

## C. Antwoorden

### C1. Leren van jouw aanpassingen in concepten
- **Wat:** als je een concept aanpast voordat je het verstuurt, onthoudt Claude het verschil en schrijft het de volgende keer zo.
- **Waarom:** stond in het ontwerp ("Learning from your edits"), nog niet gebouwd. Onderzoek laat zien dat te gepolijste AI-mail als minder oprecht overkomt; dit houdt concepten persoonlijk.
- **Kan het?** Ja.
- **Werk:** M
- **Besluit:**

### C2. Meer dan 6 concepten per keer
- **Wat:** grens instelbaar maken, of concepten pas maken als je een mail opent.
- **Waarom:** nu krijgen alleen de eerste 6 mails die antwoord nodig hebben een concept.
- **Kan het?** Ja. Meer concepten = meer Claude-gebruik.
- **Werk:** S
- **Besluit:**

### C3. Afspraakvoorstellen met je agenda
- **Wat:** bij een verzoek om af te spreken stelt Claude vrije momenten uit je agenda voor.
- **Waarom:** Shortwave voegt afspraken toe aan je agenda; Inbox Zero doet agendabeheer.
- **Kan het?** Alleen met een agenda-koppeling (Google Agenda-connector, of uitbreiding van de Outlook-connector met agenda-rechten).
- **Werk:** L
- **Besluit:**

---

## D. Vinden

### D1. Zoeken in gewone taal
- **Wat:** "wat staat er nog open met mijn boekhouder?" over Gmail en Outlook heen.
- **Waarom:** Shortwave's sterkste punt volgens vergelijkingen. Het zoekveld stond in het ontwerp.
- **Kan het?** Gmail: ja. Outlook: connector moet een zoekfunctie krijgen.
- **Werk:** M
- **Besluit:**

### D2. Job-map in de app bekijken
- **Wat:** na het verplaatsen naar Job ook de inhoud van de Job-map/het Job-label in de app tonen.
- **Waarom:** nu is Job in de app meteen weer leeg na het sorteren.
- **Kan het?** Gmail: ja (zoeken op label). Outlook: connector moet een eigen map kunnen lezen.
- **Werk:** S
- **Besluit:**

### D3. Categorieën ook als labels in Gmail en categorieën in Outlook
- **Wat:** Claude's indeling (Urgent, FYI, …) ook zichtbaar in Gmail en Outlook zelf.
- **Waarom:** dan zie je de indeling ook op je telefoon.
- **Kan het?** Ja: Gmail-labels en Outlook-categorieën (de connector heeft `set_categories` al).
- **Werk:** M
- **Besluit:**

---

## E. Bediening en vertrouwen

### E1. Sneltoetsen
- **Wat:** `e` archiveren, `r` gelezen, `j`/`k` volgende/vorige, `Enter` openen.
- **Waarom:** scheelt veel tijd bij mail; Superhuman staat erom bekend.
- **Kan het?** Ja.
- **Werk:** S
- **Besluit:**

### E2. Rustiger knoppen per mail
- **Wat:** minder knoppen tegelijk; de belangrijkste (Send, Archive) duidelijk voorop, de rest in een menu.
- **Waarom:** nu 3 + 3 + 4 knoppen per mail.
- **Kan het?** Ja.
- **Werk:** S
- **Besluit:** ✅ gebouwd (10 dec 2026): per mail Read & archive + Mark as read + menu "Move"; boven de lijst Read & archive all + menu "More".

### E3. Logboek
- **Wat:** lijst van wat de app gedaan heeft (verplaatst, gearchiveerd, verzonden), met ongedaan maken.
- **Waarom:** vergelijkingen noemen toestemming, ongedaan maken en een logboek als basis voor vertrouwen bij automatische acties.
- **Kan het?** Ja.
- **Werk:** S
- **Besluit:**

### E4. Mobiel gebruik
- **Wat:** Inbox Manager ook op telefoon.
- **Waarom:** mail lees je vaak onderweg.
- **Kan het?** Gmail-deel: waarschijnlijk wel via claude.ai. Outlook-deel: nee, de lokale connector werkt alleen in de Claude desktop-app op deze computer. Zou een online gehoste connector vragen.
- **Werk:** L
- **Besluit:**

---

## F. Technisch onderhoud

### F1. Toestemming na herstart
- **Wat:** na elke herstart van de Claude-app moet je opnieuw op Allow klikken voor de Outlook-connector.
- **Kan het?** Geen instelling gevonden om dit permanent te maken; hangt van Claude zelf af.
- **Besluit:**

### F2. Azure-map actief houden
- **Wat:** de Standaardmap in Azure (waar de Outlook-app geregistreerd staat) kan door Microsoft als inactief worden verwijderd; hoe lang dat duurt is niet officieel beschreven.
- **Opties:** risico accepteren, Betalen per gebruik zonder diensten, of Outlook doorsturen naar Gmail.
- **Besluit:**

### F3. Opnieuw inloggen bij Outlook
- **Wat:** de Microsoft-login verloopt na ~90 dagen zonder gebruik. Nu via de terminal; kan een knop of duidelijke melding in de app worden.
- **Werk:** S
- **Besluit:**

---

## Bronnen

- [Geekflare: Best AI Email Assistants 2026](https://geekflare.com/guides/best-ai-email-assistants/)
- [Zapier: Best AI Email Assistants](https://zapier.com/blog/best-ai-email-assistant/)
- [Inbox Zero: 16 Best AI Email Assistants](https://www.getinboxzero.com/blog/post/best-ai-email-assistants)
- [Inbox Zero op GitHub](https://github.com/elie222/inbox-zero)
- [aiemaily: AI Email Triage Tools](https://aiemaily.com/blog/best-ai-email-triage-tools)
- [Superhuman: Follow Up Faster](https://help.superhuman.com/hc/en-us/articles/46005792082445-Follow-Up-Faster)
- [Superhuman: The next evolution of Superhuman AI](https://blog.superhuman.com/the-next-superhuman-ai/)
- [Clean Email: Top Email Management Tools](https://clean.email/best-email-tools)
- [MIT CSAIL: YouPS, onderzoek naar e-mailautomatisering](https://people.csail.mit.edu/soya/ocean/youps)
- [PsyPost: managers die AI gebruiken worden als minder oprecht gezien](https://www.psypost.org/managers-who-use-ai-to-write-emails-seen-as-less-sincere-caring-and-confident/)
- [Stanford HAI: When AI writes your email](https://hai.stanford.edu/news/when-ai-writes-your-email)
