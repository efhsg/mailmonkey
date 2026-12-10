# Security

- The repository is public: never commit secrets, token caches, the Outlook client ID, the
  owner's artifact slug, or real mail and senders from the owner's mailbox.
- Test fixtures use invented senders and subjects only.
- The Outlook token cache stays in `~/.config/outlook-connector/`, readable only by the owner.
- HTML built from email content is escaped before rendering.
