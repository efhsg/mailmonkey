# Headless core suite (test/core-headless.mjs). Only the app page and test/ go in; the
# Outlook connector and real mail never do.
FROM mcr.microsoft.com/playwright:v1.64.1-noble
WORKDIR /app
COPY inbox-app/index.html inbox-app/index.html
COPY test/ test/
USER pwuser
ENV CHROME=/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-linux64/chrome-headless-shell
CMD ["node", "test/core-headless.mjs"]
