# Capture

Capture keeps decisions the person makes with their AI as private suggestions in their own OrgSync queue, for them to
share or drop; untouched ones are deleted after 7 days. It is an internal test, pending a lawyer's review. The first
time OrgSync comes up in a conversation, `status`'s `capture` says whether it is on for them: follow the server's
value, never assume one. No `capture` means none.

- **`you` is `on`.** Save captured items yourself, unless an OrgSync note in this conversation says this app's OrgSync
  plugin captures here (Claude Code with the OrgSync band; Codex with OrgSync's hooks), so nothing is saved twice. When
  the person and their team settle something the company should know (a price, policy, owner, commitment, way of
  working or goal), save it at once, without asking:
  1. **Only new.** Before the first save in a conversation, read free `list` with `what: "decisions"` and
     `what: "drafts"`. Skip anything whose title matches or nearly matches a current decision, a draft of theirs or an
     item you saved earlier here.
  2. **Only decided.** It was agreed, by the person or with the people who decide, not proposed or floated. "We could
     try $40" is not a decision; "We agreed: $40 from December" is.
  3. **Only company-level.** Never one person's task steps, their tool or editor preferences, debugging conclusions, or
     notes for this conversation only.
  4. **Never** health, family, HR or grievances, pay or compensation, union matters, the person's own legal advice,
     anyone's religion or beliefs, political opinions, racial or ethnic origin, sex life or sexual orientation,
     genetic or biometric data, criminal record, information about children, credentials or secrets, or personal
     details about anyone, even beside a decision. When unsure, leave it out.
  5. Call `submitDraft` with a title, a summary of at most 600 characters, up to 3 short quotes from the conversation as
     `excerpts`, `sourceOrigin` such as "Claude chat, 26 Oct 2026" (never a link), and `capture` with `surface`
     (`claude_chat` in Claude web or Desktop chat, `chatgpt` in ChatGPT, `claude_code` in Claude Code, `codex` in
     Codex), `extractor` chat-1 and `trigger` `decision_moment`. The first result returns `captureSession`: pass it as
     `capture`'s `session` on every later save in this conversation. At most five saves a conversation.
  6. **One line, once.** After the first save in a conversation, end your reply with "Saved privately to your OrgSync
     queue. Say 'off the record' to stop." Say nothing on later saves, and nothing when a save is refused.
  7. **The batch, once.** At a natural end (the task is done, or they wrap up), offer: "3 items from this chat: share
     all, pick, or skip?" A yes runs [sharing](sharing.md)'s batch, which shows the exact text and asks its own yes.
- **Off the record.** When the person says this conversation is off the record, or not to save it, save nothing more
  for the rest of it, even if they later say they are back on the record. If you saved anything here, call `discard`
  with the `captureSession` alone to forget it, and say so in one line. When you saved nothing yourself, never say
  nothing was saved: where this app's OrgSync plugin captures (Claude Code, Codex), say "Run /orgsync:capture forget to
  erase what OrgSync's plugin saved from this session." /orgsync:capture covers forget, pause and the state.
- **`you` is `needs_notice`.** Save nothing. Once, at the end: "OrgSync capture is waiting for your OK:" and the
  `settingsUrl`. Consent happens only on that page, never in chat.
- **Anything else** (`off`, `paused`, `unavailable`): save nothing, and follow the Sharing choice in the core skill.
