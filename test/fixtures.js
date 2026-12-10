// Invented test mail only (.claude/rules/security.md). `category` is what the mocked sorter returns.
window.MOCK_FIXTURES = {
  outlook: [
    { id: 'ol-1', from: { name: 'Sam Example', address: 'sam@example.org' }, subject: 'Can you confirm Thursday?', ageDays: 1, preview: 'Hi, could you let me know if Thursday works?', category: 'reply' },
    { id: 'ol-2', from: { name: 'Example Bank', address: 'noreply@bank.example' }, subject: 'Controleer je gegevens', ageDays: 2, preview: 'Wij vragen je je gegevens te controleren voor 20 december.', category: 'fyi' },
    { id: 'ol-3', from: { name: 'Job Alerts', address: 'jobs@jobboard.example' }, subject: 'Vacature voor Data Engineer', ageDays: 40, preview: 'Nieuwe vacature die bij je past.', category: 'jobs' },
    { id: 'ol-4', from: { name: 'Job Alerts', address: 'jobs@jobboard.example' }, subject: 'Vacature voor Software Engineer', ageDays: 3, preview: 'Nieuwe vacature die bij je past.', category: 'jobs' },
    { id: 'ol-5', from: { name: 'Web Shop', address: 'orders@shop.example' }, subject: 'Your order receipt 1042', ageDays: 5, preview: 'Thanks for your order. Total 24.95.', category: 'receipt' },
    { id: 'ol-6', from: { name: 'News Weekly', address: 'news@weekly.example' }, subject: 'This week in tech', ageDays: 2, preview: 'Top stories of the week.', category: 'news' }
  ],
  gmail: [
    { tid: 't-1', mid: 'gm-1', from: { name: 'Alex Example', address: 'alex@example.net' }, subject: 'Server down since this morning', ageDays: 0, preview: 'The server is down and customers are waiting. Can you look today?', category: 'urgent' },
    { tid: 't-2', mid: 'gm-2', from: { name: 'Store', address: 'receipts@store.example' }, subject: 'Payment receipt', ageDays: 10, preview: 'Your payment was received.', category: 'receipt' },
    { tid: 't-3', mid: 'gm-3', from: { name: 'Club Example', address: 'info@club.example' }, subject: 'Season schedule', ageDays: 20, preview: 'Here is the schedule for the new season.', category: 'keep' },
    { tid: 't-4', mid: 'gm-4', from: { name: 'Promo', address: 'promo@deals.example' }, subject: 'Weekend deals', ageDays: 1, preview: '50% off this weekend.', category: 'news' }
  ],
  sent: ['Hi Sam,\n\nThursday works for me. See you then.\n\nBest,\nTest User'],
  // Answer for rule ideas ("An inbox assistant ..."); change with mock.setRuleIdea().
  ruleIdea: { options: [{ type: 'sender' }] },
  // Saved private storage at start, by path. Use {uid} for the user id.
  // bank.example stands in for a protected sender, so no real organisation appears in tests.
  db: { 'data/users/{uid}/profile': { protectedSenders: ['bank.example'] } }
};
