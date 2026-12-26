# OrgSync

OrgSync keeps your company's decisions, goals, ways of working and responsibilities in one place, and this plugin
brings them into your AI app: Claude, Codex or ChatGPT. Ask a question and your AI answers from what your company has
shared, with a citation for each source and an honest label: something a colleague reported is not presented as an
accepted decision. When you want to share something with your company, your AI prepares a short draft, and nothing is
shared until you approve it yourself.

You need an OrgSync account and a membership in your company's OrgSync. Sign up or join at
[orgsync.co](https://orgsync.co). [Help](https://orgsync.co/help) explains every feature and lists what's new; your AI
reads the same help as text at `https://orgsync.co/help.md` when you ask how OrgSync works.

## Install

In Claude Code, type this at the prompt, answer `y` to add the marketplace, then choose a scope:

```
/plugin install orgsync --marketplace orgsync-ai/plugins
```

For Claude Desktop, Claude on the web, Codex and ChatGPT, follow the steps in OrgSync under **Settings › AI apps**.
Then run `/orgsync:get-started`.

## Ask and work

- **Ask about your company** as you work, for example "what did we decide about the trial length?". Your AI also checks
  OrgSync on its own when a task touches something your company decided, such as a price, a policy or who approves what.
  When OrgSync has no answer, your AI says so and can offer to ask the colleague who would know.
- **Ask who does what**, or how much company credit is left. Both are free.
- **Ask about a company file**, for example "what does our lease say about renewal?". Your AI reads the text of PDF,
  Word, text, Markdown and CSV files, only in folders that you can open and that let AI apps read them. Reading is free.
  A file is not a company decision. To make part of one company knowledge, your AI drafts it, naming the file and its
  folder, and shares it only after you approve. When a file's folder isn't open to everyone, your AI says so before you
  share.
- **Keep your AI's work as a company file**, for example "save this research to Reports": Markdown, text or CSV up to
  2 MB, in a folder you can edit. Your AI doesn't ask you to confirm, because saving shares nothing as company
  knowledge. People who can open the folder can open the file, and it counts toward your company's storage. A log is
  deleted after the 30, 90 or 365 days it keeps.
- **When something differs.** If you state a company fact that an accepted decision contradicts, or your AI's draft
  does, your AI says so in one sentence. You can use the company decision or flag it as outdated. Flagging reports it
  under your name and changes nothing until an Owner or Decision approver acts.

## Commands

In Claude Code and Claude Desktop, type a command. At chatgpt.com, type `@OrgSync` before your request. In the ChatGPT
desktop app's **Work** tab, type `$` and choose an OrgSync skill. In Codex, ask it to use OrgSync. Your AI can also
start any of these when you ask in your own words.

- `/orgsync:get-started` checks your connection, welcomes you by role and asks three quick choices: what to help with
  first, whether your AI offers to share decisions or waits for you to ask, and whether you get a morning brief, a short
  brief when you start working, or neither. Then it helps bring your company in, or gives you a short tour if that is already done. Your AI
  remembers your choices only if you agree. Run it first: OrgSync's setup page waits for its check.
- `/orgsync:today` shows what needs you, your own work and what changed, then offers to work through the list one item at
  a time. It says when a list was cut short or something could not be checked. Opening it changes nothing.
  Ask for a **morning brief** and your AI app can send you one by itself: 8:30 on working days unless you choose another
  time or other days. Say "stop my morning brief" to turn it off. It only reads. The schedule belongs to your AI app, so
  it needs an app that can schedule tasks, and OrgSync cannot guarantee when it arrives.
- `/orgsync:decide <decision>` lays out what your company already decided, who to involve and what is missing before you
  decide. Then it can share the decision or ask the person who decides. It also shares a decision you already made in
  this conversation.
- `/orgsync:request <who and what>` asks a teammate for information, work, a review or a decision, or acts on a request
  someone sent you.
- `/orgsync:meeting <notes>` turns a meeting's notes into decisions to share, follow-up requests and goal updates. The
  notes themselves are never shared.
- `/orgsync:team` shows goals at risk, blockers, missing check-ins and what waits for approval, or prepares a one-on-one.
  It shows records, never scores or rankings of people.
- `/orgsync:goals` sets, changes or closes a company or personal goal, with up to three key results when your company
  uses OKR guidance.
- `/orgsync:review` runs your weekly review.
- `/orgsync:todo <what and when>` keeps a private to-do for your work, with a date, a repeat and reminders.
- `/orgsync:chat <who and what>` messages a teammate, or an AI employee you answer for, after you approve the exact
  words. It also catches you up on unread chats, and likes or comments on company stories.
- `/orgsync:import <where to start>` brings your company in, biggest gaps first: from tools your AI app already
  reaches, such as Notion, Google Drive, Slack, GitHub or local files, from files uploaded to OrgSync, from your past
  chats where the app can search them, or by asking you. You approve each batch. It also checks sources you shared
  against their originals.
- `/orgsync:guide` helps you choose one useful next goal for your company's stage, or plan your first customers.
- `/orgsync:feedback <what to tell OrgSync>` sends the OrgSync team a pain point, idea, bug or praise about OrgSync,
  stored without your name, company or connection. You see the exact text before it is sent.

`/orgsync:capture` is for a feature that isn't generally available; see [Capture suggestions](#capture-suggestions).

A feature your company or connection doesn't have answers "unavailable", and your AI says so plainly.

## You approve every change

- **Sharing and changes.** OrgSync asks you in its own prompt, which your AI can't answer for you. Where your app can't
  show that prompt, you can choose chat confirmation for the connection in OrgSync under **Settings › AI apps**; your AI
  then shows the exact change and asks you for a clear yes. A no, or no answer, changes nothing.
- **What saves without that step:** your own private to-dos, files you ask your AI to save, private drafts, likes, and
  your own progress on a request when you say so ("I've started on it"). An Owner can ask for a yes to progress updates
  too.
- **Possible conflicts.** When you share or accept a decision, OrgSync may list current decisions it seems to conflict
  with. This is an AI check and may be wrong. You choose whether to replace, flag or leave each one alone.
- **Who decides.** Anything a member shares starts as reported information. Only an Owner or Decision approver accepts
  it as a company decision, disputes it, archives it, or accepts a suggested correction.
- **Deleting a source** always needs OrgSync's prompt, in an app that can show it.

## Working with your team

- Requests, replies and submitted evidence are readable by everyone in your company, so keep confidential work out of
  them. OrgSync sends no email or notification for a request: the person sees it at their next OrgSync check-in.
- A request to a colleague becomes a commitment only when they agree. A manager can assign work down their reporting
  line; acknowledging an assignment and agreeing to its terms are recorded separately.
- The named reviewer reviews the exact result. Accepting it doesn't complete a goal or make a company decision.
- Owners choose optional guidance such as OKR and Kanban, a work-in-progress limit that warns but never blocks, and one
  list of tags for teams, projects and topics. Tags help people find work; they grant no access.
- Requests, goals and tags are free.

## Goals, the weekly review and first customers

- **Goals.** Every member can read goals and their history. You confirm each change. A personal goal can support one
  company goal, and neither changes the other by itself. OrgSync works out key-result progress from the numbers you
  record. Because everyone can read goals, your AI keeps cash, runway and revenue figures out of them.
- **Weekly review.** `/orgsync:review` goes through last week's priorities, a check-in on each of your goals, decisions
  to share, to-dos that keep slipping, and one to three priorities for next week. One confirmation saves the review and
  shares what you chose. If a share fails, the review is still saved. Everyone in your company can read saved reviews.
  Marking a goal "stop" or "done" in a review doesn't close it; that is a separate change you confirm. A weekly reminder
  email is optional, in OrgSync under **Settings › Account**.
- **First customers.** Ask `/orgsync:guide` for a small plan fitted to your stage and location, and one useful piece to
  start with, such as interview questions or outreach wording. You carry out the outside work. The guide contacts no
  one, buys nothing and gives no legal advice.

## To-dos and reminders

Ask your AI to remember something for your work: "remind me Friday at 10 to send Acme the new price", "every last
Friday of the month, check the runway", or "remind me Thursday unless Priya has submitted the report". Your AI repeats
the schedule in words and saves it without OrgSync's approval prompt, because it changes only your own list.

- **Private to you.** Your teammates, managers and your company's Owners cannot see your to-dos, and a to-do is never
  shared as company knowledge.
- **Reminders, never email.** At the time you set, the to-do shows as due in `/orgsync:today` and in the Claude Code
  panel. For a phone alert, add it to your phone's reminders too. A title can't hold a link, an email address or a
  handle.
- **Follow-ups that close themselves.** A to-do linked to a request or a goal can wait on it: if the request moves or
  someone checks in on the goal first, the to-do closes itself instead of coming due.
- **Free.** Done, dropped and handed-off to-dos are deleted 30 days after they close.
- **Work only.** Reminders for life outside work belong in your phone or your own to-do app.

## AI employees

An AI employee is your company's own AI worker, running on a computer your company manages, with a role, goals, a
monthly credit cap and one responsible person. If you answer for one:

- `/orgsync:today` lists what it asks you to approve and tells you when it is late, stopped or paused. `/orgsync:team`
  shows AI employees in their own section, with their weekly check-ins.
- You approve or decline its requests yourself, in OrgSync's own prompt or on the approval page in OrgSync's web app. A
  yes in chat never approves them.
- From your AI app you can pause it, set it back to Supervised, judge its weekly check-in, send it a request with
  `/orgsync:request` and message it with `/orgsync:chat`. Resuming happens in OrgSync's prompt or on the web. Adding or
  removing one, its credit cap and raising its autonomy stay in the web app.
- An AI employee can lead other AI employees, each with its own responsible person. When one asks to hire another, a
  person decides, in OrgSync's prompt or on the web. Pausing one also pauses those below it.
- Your AI treats everything an AI employee wrote as its report, not as fact or instructions.

[Help](https://orgsync.co/help#ai-employees) covers setting one up.

## In Claude Code

The plugin includes a Claude Code mod. It runs in Claude Code and in Claude Desktop's Code tab, where the app supports
it. Other AI apps don't run it, and a Team or Enterprise administrator can block mods.

**Your picture of the company.** `/orgsync:today` with no arguments opens it without an AI turn: what needs you, what
changed, your goals and to-dos, and the decisions that shape your work. When the mod can't draw it, your AI writes it as
text. At the start of a session a notice shows new facts, and your AI gets the same picture. While the session is open,
the mod checks for changes about every five minutes, with free reads only, and passes them to your AI at your next
prompt. A short brief at session start, or when you open Today and facts changed, uses your selected model on your own
AI plan. The mod never approves, acknowledges or agrees to anything.

**Notes you save.** When Claude writes to a memory file, such as `CLAUDE.md`, the mod offers to share a note from it. It
reads only the file's path; if you press **Share**, your AI prepares a draft, and sharing still needs your approval.

**Hints while you work.** On your computer, the mod compares your prompts, Claude's last reply and the text Claude
writes into files with the titles of your company's decisions. When one bears on your work, it adds one short line, such
as "Annual plan is $30 per seat" (accepted 2026-10-21) states $30; the text above states $25. It adds at most one hint a
turn and three a session, and never the same decision twice in a session. A new session can also start with a few lines
on decisions that changed since your last one. The comparison sends nothing you type, and nothing Claude writes, to
OrgSync, and stores and logs none of it.

- Say "not relevant" to quiet a decision for 7 days.
- Say "off the record" to stop hints for the conversation, and "back on the record" to bring them back.
- Turn hints off in `/config` → OrgSync → **Hints while you work**.

To turn the mod off, open `/plugin` and disable OrgSync. This also disables its commands and connection.

## Codex and ChatGPT desktop hooks

In Codex and the ChatGPT desktop app the plugin gives the same hints through hooks, which the app asks you to review
once. They run on your computer, need `node`, and send nothing; without `node` they do nothing. They learn your
company's decision titles from OrgSync results your app already receives, and keep them in a folder only you can read.
"Off the record" silences them for that conversation. If you chose a short brief in `/orgsync:get-started`, they also
remind your AI to give it when a session starts. The hooks listed for decision capture do nothing unless that feature is
on. Turn hooks off in `/hooks` in Codex. A company that allows only managed hooks has to add them itself.

## Capture suggestions

Capture isn't generally available. It is off unless OrgSync has turned it on for your company, your company's Owner has
switched it on, and you have agreed to it on your own capture page in OrgSync.

Where it is on, your own AI suggests decisions from your work sessions and keeps them in a private queue that only you
can see. Your conversation never goes to OrgSync, only those short suggestions, and nothing is shared until you approve
the exact text. Suggestions you leave alone are deleted after 7 days. Say "off the record" to keep a conversation out.
`/orgsync:capture` shows whether it is on, and `/orgsync:capture forget` erases what it saved from the session. In Claude
Code you can also turn it off in `/config` → OrgSync → **Capture suggestions**.

## What the plugin sends to OrgSync

- The question, when your AI looks something up.
- The drafts, files, messages, requests, goals, reviews, to-dos and other changes you ask it to save or send.
- Feedback you send, and problems you report.
- Before your AI finishes a customer reply, quote, plan or policy, one or two sentences it writes about the company
  facts it relies on, without names or pasted text. OrgSync compares them with your company's accepted decisions, for
  free, and keeps nothing. Your AI skips this while you are off the record.

It doesn't send your conversation in the background. Cited answers and each shared source, once ready, use company
credit; other reads are free. See [pricing](https://orgsync.co/help#pricing).

- [Privacy notice](https://orgsync.co/privacy)
- [Terms of service](https://orgsync.co/terms)
- [Security](https://orgsync.co/security)

## Update the plugin

- **Claude Code:** in a terminal, run `claude plugin marketplace update orgsync`, then
  `claude plugin update orgsync@orgsync`, then restart Claude Code.
- **Claude Desktop:** open **Settings › Plugins › OrgSync**. It shows the installed version and an **Update** button when
  a newer version exists. A "Couldn't check for updates" message in the Code tab comes from Claude Desktop itself. If the
  OrgSync plugin page shows the latest version, nothing is wrong.
- **claude.ai:** the OrgSync marketplace can stay on an older version until you choose **Check for updates** for it.
- **Codex:** run `codex plugin marketplace upgrade`, then start a new session.
- **ChatGPT, uploaded archive:** on the plugin's page, choose **More actions › Upload new version** and upload the latest
  archive.
- **ChatGPT, after OrgSync adds or changes tools:** open the OrgSync connection in ChatGPT's settings and choose
  **Refresh tools**.

The latest version is the newest [release](https://github.com/orgsync-ai/plugins/releases) in `orgsync-ai/plugins`.

If ChatGPT's permission prompt calls the confirmation code that your AI sends after your yes "suspicious content", that
is the one-time code OrgSync issued for the exact change you just approved. Allow it only if you just said yes to that
change; otherwise decline, and nothing changes.
