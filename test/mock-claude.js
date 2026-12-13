// Mocked artifact runtime for inbox-app/index.html. Loaded by test/serve.py before the app.
// window.claude answers the app; window.mock records calls and drives tests.
(function () {
  const F = window.MOCK_FIXTURES;
  const UID = 'test-user';
  const now = Date.now();
  const iso = (days) => new Date(now - days * 864e5).toISOString();
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const clone = (x) => (x === undefined ? x : JSON.parse(JSON.stringify(x)));
  const WRITES = new Set(['update_messages', 'move_message', 'mark_read', 'label_thread', 'unlabel_thread', 'create_label',
    'create_reply_draft', 'send_draft', 'create_draft', 'update_draft', 'send_message', 'unsubscribe_one_click', 'send_unsubscribe_mail']);

  // Error texts as the Claude desktop app sends them (the app matches on the 'cancelled' text).
  const MESSAGES = {
    cancelled: 'This tool only runs right after you act in this Artifact — click into the Artifact and try again.',
    declined: 'The user declined this tool call.',
    rate_limited: 'Too many host tool calls in flight'
  };

  const state = { calls: [], writes: [], prompts: [], failures: {}, ruleIdea: clone(F.ruleIdea), labels: [], store: {} };
  Object.entries(F.db || {}).forEach(([p, v]) => { state.store[p.replace('{uid}', UID)] = clone(v); });
  const bySubject = {};
  [...F.outlook, ...F.gmail].forEach((m) => { bySubject[m.subject] = m.category; });
  const gmailById = Object.fromEntries(F.gmail.map((g) => [g.mid, g]));

  const outlook = {
    whoami: () => ({ email: 'test.user@outlook.example' }),
    list_messages: ({ top = 50, skip = 0 }) => ({ messages: F.outlook.slice(skip, skip + top).map((m) => ({
      id: m.id, from: m.from, subject: m.subject, received: iso(m.ageDays), preview: m.preview, web_link: '' })) }),
    get_message: ({ message_id }) => ({ body: ((F.outlook.find((m) => m.id === message_id) || {}).preview || '') + '\n\n(full mock body)' }),
    list_sent_messages: () => ({ messages: F.sent.map((body) => ({ body })) }),
    create_reply_draft: ({ message_id }) => ({ draft_id: 'draft-' + message_id, web_link: '' }),
    send_draft: () => ({ ok: true }),
    mark_read: ({ message_id }) => ({ id: message_id }),
    move_message: ({ message_id }) => ({ id: message_id }),
    update_messages: ({ updates }) => ({ results: updates.map((u) => ({ message_id: u.message_id, ok: true, id: u.message_id, error: '' })) }),
    // Unsubscribe headers only for the invented newsletter "This week in tech" (ol-6).
    get_unsubscribe: ({ message_id }) => (message_id === 'ol-6' ? { list_unsubscribe: '<mailto:leave@unsub.weekly.example?subject=stop>, <https://unsub.weekly.example/u/1>', list_unsubscribe_post: 'List-Unsubscribe=One-Click' } : {}),
    unsubscribe_one_click: () => ({ unsubscribed: true }),
    send_unsubscribe_mail: () => ({ sent: true, to: 'leave@unsub.weekly.example' })
  };
  const gmail = {
    search_threads: ({ query }) => (/in:sent/.test(query)
      ? { threads: [{ id: 'sent-1' }] }
      : { threads: F.gmail.map((g) => ({ id: g.tid, messages: [{ id: g.mid }] })) }),
    get_message: ({ messageId }) => {
      const g = gmailById[messageId];
      if (!g) throw { code: 'tool_error', message: 'Unknown message ' + messageId };
      return { sender: g.from.address, addressDisplayNames: [{ emailAddress: g.from.address, displayName: g.from.name }],
        threadId: g.tid, subject: g.subject, date: iso(g.ageDays), snippet: g.preview, plaintextBody: g.preview + '\n\n(full mock body)' };
    },
    get_thread: () => ({ messages: F.sent.map((b) => ({ labelIds: ['SENT'], plaintextBody: b })) }),
    list_labels: () => ({ labels: [{ labelId: 'INBOX', name: 'INBOX' }, { labelId: 'UNREAD', name: 'UNREAD' }, ...state.labels] }),
    create_label: ({ displayName }) => { const l = { labelId: 'Label_' + (state.labels.length + 1), name: displayName }; state.labels.push(l); return l; },
    label_thread: () => ({}),
    unlabel_thread: () => ({}),
    create_draft: ({ replyToMessageId }) => ({ id: 'gdraft-' + replyToMessageId, viewUrl: '' }),
    update_draft: ({ draftId }) => ({ id: draftId, viewUrl: '' }),
    send_message: () => ({})
  };
  const servers = { 'host:outlook': outlook, Gmail: gmail };

  const mcp = {
    async callTool(server, tool, input) {
      await wait(15);
      state.calls.push({ server, tool, input: clone(input) });
      const f = state.failures[tool];
      if (f && f.count > 0) { f.count--; throw { code: f.code, message: f.message || MESSAGES[f.code] || 'Mock ' + f.code + ' for ' + tool }; }
      const h = servers[server] && servers[server][tool];
      if (!h) throw { code: 'server_not_connected', message: 'Mock has no ' + server + ' ' + tool };
      if (WRITES.has(tool)) state.writes.push({ server, tool, input: clone(input) });
      return { payload: h(input || {}) };
    }
  };

  const sample = async (prompt) => { state.prompts.push(String(prompt)); await wait(20); return { text: 'Thanks for your message.\n\n[TODO: answer the question]\n\nBest,\nTest User' }; };
  sample.json = async (prompt) => {
    await wait(20);
    const p = String(prompt);
    state.prompts.push(p);
    if (p.startsWith('You sort the inbox')) {
      const items = JSON.parse(p.slice(p.lastIndexOf('Emails:\n') + 8));
      return items.map((it) => { const category = bySubject[it.subject] || 'other';
        return { i: it.i, category, summary: 'Mock summary', why: 'Mock: fixture category ' + category, needs_reply: ['reply', 'urgent'].includes(category) }; });
    }
    if (p.startsWith('An inbox assistant')) return clone(state.ruleIdea);
    if (p.startsWith('These are emails one person wrote')) return { traits: ['Short and friendly'], examples: [], sign_off: 'Best,' };
    return {};
  };

  const db = {
    doc: (path) => ({
      get: async () => ({ exists: path in state.store, data: () => clone(state.store[path]) }),
      set: async (data) => { state.store[path] = clone(data); }
    })
  };
  const user = { id: async () => UID };

  window.claude = { use: async (name) => ({ mcp, sample, db, user })[name] || null };

  const $ = (s) => document.querySelector(s);
  window.mock = {
    state,
    get calls() { return state.calls; },
    get writes() { return state.writes; },
    get prompts() { return state.prompts; },
    wait,
    // code: 'cancelled' (needs a click), 'declined' (sent as code 'cancelled' with a decline text),
    // 'rate_limited', 'tool_error', 'server_not_connected', 'needs_reauth'.
    failNext(tool, code, count = 1, message) {
      state.failures[tool] = code === 'declined' ? { code: 'cancelled', count, message: MESSAGES.declined } : { code, count, message };
    },
    setRuleIdea(answer) { state.ruleIdea = clone(answer); },
    click(selector) { const el = $(selector); if (!el) throw new Error('No element ' + selector); el.click(); },
    async sortNow(ms = 1500) { $('#sortBtn').click(); await wait(ms); },
    async lane(cat) { $('[data-cat=' + cat + ']').click(); await wait(100); },
    async open(re) { const row = [...document.querySelectorAll('.row')].find((r) => re.test(r.textContent)); if (!row) throw new Error('No row ' + re); row.click(); await wait(60); },
    async act(name, ms = 400) { $('#reader [data-act=' + name + ']').click(); await wait(ms); },
    counts() { return Object.fromEntries([...document.querySelectorAll('[data-cat]')].map((b) => [b.dataset.cat, +(b.textContent.replace(/\D+/g, '') || 0)])); },
    card() { const c = $('.idea'); return c ? c.innerText.replace(/\s+/g, ' ').trim() : null; },
    toast() { const t = $('#toast'); return t && !t.hidden ? t.innerText.replace(/\s+/g, ' ').trim() : null; }
  };
})();
