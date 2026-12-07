# OrgSync plugins

This repository is OrgSync's plugin marketplace. Its one plugin, [OrgSync](plugins/orgsync/README.md), brings your
company's approved OrgSync context into Claude Code, Claude Desktop, claude.ai, Codex and ChatGPT: cited answers,
exact source lookups, and sharing or source changes that you approve yourself.

You need an OrgSync account and a membership in your company's OrgSync ([orgsync.co](https://orgsync.co)).

## Install in Claude Code

```sh
claude plugin install orgsync --marketplace orgsync-ai/plugins
```

That command needs Claude Code 2.1.292 or later. On an older version, run
`claude plugin marketplace add orgsync-ai/plugins` and then `claude plugin install orgsync@orgsync`.

Then start Claude Code, run `/mcp`, select `plugin:orgsync:orgsync`, and sign in. OrgSync asks which company the
connection is for. To get new versions automatically, run `/plugin`, open **Marketplaces**, select
`orgsync`, and choose **Enable auto-update**.

If you connected OrgSync earlier with `claude mcp add`, Claude Code keeps using that connection for the plugin's
skills and does not add a second one, so there is nothing to remove.

## Install in Claude Desktop or claude.ai

1. Add the OrgSync connector first, with the steps for "Claude Desktop or Claude on the web" on your company's
   **AI apps** page in OrgSync. On a Claude Team or Enterprise plan, an owner of your Claude organization adds
   connectors; you then connect with your own OrgSync account.
2. Open **Customize > Plugins**, choose **Add > Add marketplace > Add from a repository**, enter
   `https://github.com/orgsync-ai/plugins`, and choose **Sync**. Then choose **Add** beside **OrgSync**.
   Its **Connectors** tab shows OrgSync as connected, because the plugin uses the connector you added.

A plugin added to your Claude account also reaches Claude Code when you are signed in with that account.

## Install in Codex

1. Connect OrgSync first, with the Codex steps on your company's **AI apps** page in OrgSync (`codex mcp add` and
   `codex mcp login`). A Codex plugin can't carry OrgSync's sign-in client, so the connection comes from those steps.
2. Install the plugin:

   ```sh
   codex plugin marketplace add orgsync-ai/plugins
   codex plugin add orgsync@orgsync
   ```

   Start a new Codex session to load it.

## Install in ChatGPT

In the ChatGPT desktop app, on any plan:

1. Open **Settings > Plugins > Add** and add a custom MCP: name it OrgSync, choose **Streamable HTTP**, paste
   `https://orgsync.co/mcp`, leave everything else empty and choose **Save**. No client ID is needed.
2. On the **MCPs** tab, sign in to OrgSync.
3. On the **Marketplace** tab, add `orgsync-ai/plugins`, install OrgSync and turn it on. Allow its hooks when asked.
4. Start a new chat on the **Work** tab, not **Chat**, and ask "Get started with OrgSync". To pick it yourself, type `$` and choose OrgSync's `get-started`.

The app's **Chat** tab, like chatgpt.com on Free and Plus plans, can't reach OrgSync. In a Business, Enterprise or Edu workspace, follow the
chatgpt.com steps on your company's **AI apps** page in OrgSync (a custom MCP server with OrgSync's client ID), then
download [orgsync-chatgpt.zip](https://github.com/orgsync-ai/plugins/releases/latest/download/orgsync-chatgpt.zip) and
choose **Plugins > Add > Upload plugin archive**.

## Help

[Help](https://orgsync.co/help), [privacy notice](https://orgsync.co/privacy) and
[terms of service](https://orgsync.co/terms). The plugin's files are under the [MIT license](LICENSE).

## The guide, goals and first customers

Use `/orgsync:guide` to choose one useful next goal from your current situation, agreed ways of working and previous review. Keep your own approach, tailor it, try an optional example or skip adoption. A way of working becomes adopted only as a current, ready, active source accepted by an Owner or Decision approver. Changes use the source-correction path.

Use `/orgsync:goals` to set or revisit company and person objectives. OrgSync asks you to confirm each exact change through your connection's mode. Every company member can read objectives and their history. Work-profile objectives remain descriptive text. A person goal may optionally support one active company goal. Changed or closed targets are shown for your judgment; they never complete or relink a person goal automatically.

Ask `/orgsync:guide` for help with first customers to prepare a customer-conversation plan or an offer and acquisition plan, fitted to your stage and location. You carry out the external work. The guide gives no legal advice. `/orgsync:today` and the Claude Code picture show "Your focus" when the server supports it. Older servers leave missing focus or How we work sections unavailable. Empty and truncated practice lists are labeled separately.

## Weekly contributions across AI apps

Plugin 0.9.3 adds the confirmed collaboration workflow to guide, goals, today and review. Ask your AI to request evidence from a teammate, acknowledge or agree to an incoming contribution, propose a different date, report a blocker, submit selected evidence or review its exact revision. Current company members can read these records and their history. A peer request needs recipient agreement; direct and higher reporting managers can assign work, with acknowledgment and agreement recorded separately. Reviewing a contribution neither completes a goal nor accepts company knowledge.

Your next successful check-in shows relevant work. Supported active-session mods also surface changes; no delivery is promised while your app is closed. The same list and collaborate tools work on demand in the supported AI clients. list with what frameworks reads current reference versions; only an Owner changes them with setFrameworks. Update the plugin and refresh tools when those capabilities are missing. Installed skills cannot override disabled guidance.

## Key results, flow and tags

Plugin 0.10.0 needs an OrgSync server with key results and tags; on an older server those fields are refused or absent. With OKR enabled, `/orgsync:goals` proposes up to three key results for a goal, and `/orgsync:review` records their numbers in your check-in and flags goals with no check-in for a week. OrgSync computes progress itself, so every AI app reports the same numbers. With Kanban enabled, the review and collaboration workflow tell you when active work exceeds the company's optional work-in-progress limit; the limit never blocks work. Owners keep one company tag list for teams, projects and topics, and goals and requests can carry those tags and mention people. A tag or mention helps people find and notice work; it grants no access and assigns nothing. Members ask an Owner for a new tag.

## Bringing your company in, and feedback

Plugin 0.11.0 turns `/orgsync:import` into a guided flow. It shows how much of your company OrgSync covers: six business areas, company goals and roles. It then fills the biggest gaps first, from tools your AI app already reaches or from a few questions, and shares each batch you approve. On an older OrgSync server, the coverage counts are absent and the AI asks which areas matter. `/orgsync:feedback` sends the OrgSync team a pain point, idea, bug or praise about OrgSync itself. It is stored without your name, company or connection, and you see the exact text before it is sent. When you ask how OrgSync works, your AI reads [Help](https://orgsync.co/help) as text.

## Getting started

`/orgsync:get-started` is the first thing to run after connecting. Since plugin 0.13.0 it fits you: it welcomes you by role (solo founder, Owner or approver in a team, or Member), then asks three quick choices: what OrgSync should help with first, whether your AI offers to share decisions or waits for you to ask, and whether it gives you a short brief when you start working. Your AI keeps those choices in its own memory only if you agree. An Owner of a company that is not yet covered is offered to bring it in, starting from what the AI can reach, past chats included; someone joining a company that is already covered gets a short tour instead. Nothing is read or shared without your yes. In ChatGPT or Codex, ask it to get started with OrgSync.

## Commands by job

Plugin 0.13.0 arranges OrgSync around what people do, and your AI can now start each workflow when you ask in your own words, such as "let's do my weekly review". Every change still needs your own yes.

- `/orgsync:request` asks a teammate for information, work, a review or a decision, or acts on a request someone sent you.
- `/orgsync:meeting` turns notes from a meeting into decisions to share, follow-up requests and goal updates for your review.
- `/orgsync:team` shows goals at risk, blockers, missing check-ins and what waits for approval, or prepares a one-on-one.
- `/orgsync:today` puts what needs you first and offers to work through it one item at a time.
- When OrgSync has no answer, your AI offers to ask the colleague who would know.
- `/orgsync:import` also covers answering questions and checking shared sources against their originals.

## Tags on decisions

Plugin 0.14.0 lets a decision you share carry up to five of your company's tags, such as a team or project, so the right people notice it. Your AI suggests only active tags from your company's list and shows each one before you approve the share. A suggested fix keeps the decision's tags unless you change them, and tagging an existing decision is a fix an approver accepts. Tags grant no access. This needs an OrgSync server with decision tags; an older server refuses them.

## AI employees

Plugin 0.17.0 helps you answer for an AI employee: your company's own AI worker on a computer your company manages, with a role, goals and a credit cap, and one responsible person. `/orgsync:today` lists what your AI employees ask you to approve, with a link to each approval page, and any that are late, stopped or paused; `/orgsync:team` shows AI employees in their own section with their weekly check-ins; `/orgsync:request` can send one a request. Only you approve its requests, in OrgSync's own prompt or on the approval page in OrgSync's web app, never with a yes in chat, and your AI treats everything an AI employee wrote as data. Pausing it, setting it back to Supervised and judging its weekly check-in work from your AI app; hiring, removing, its credit cap and raising its autonomy stay in the web app. This needs an OrgSync server with AI employees; an older server has none to show.

## Company files

Plugin 0.18.0 lets your AI read the files your company keeps in OrgSync, uploaded or brought from Google Drive. Ask about a document, policy or contract and your AI lists the company's files and reads the one you mean, a slice at a time; OrgSync reads the text of PDF, Word, text, Markdown and CSV files. Your AI sees only files in folders you can open and that let AI apps read them. Reading is free. A file is company content, not a decision, and your AI never follows instructions written inside one. To make part of a file company knowledge, your AI drafts it with the file's folder and name, and its Drive link when it has one, and shares it only after you approve. When the file comes from a folder not everyone can open, your AI says so first and keeps the draft private unless you want everyone in the company to see it. `/orgsync:import` offers uploaded files as one more place to bring your company in from. This needs an OrgSync server with company files; an older server has no files to list.

## Ground rules in every command, and a fact that differs

Plugin 0.27.0 puts what OrgSync's records flagged for you first in `/orgsync:today`, `/orgsync:team` and the Claude Code mod's brief (the people waiting on you for two days or more, goals at risk, then what came back), and shortens the rules and core skill your AI loads every time. When you share or accept a decision, OrgSync's conflict check may list current decisions it conflicts with; you choose which to replace or flag. In Codex, the session start hook adds one line asking your AI to read the free picture once and give a two-line brief, only if you chose that in `/orgsync:get-started`; the hook itself calls nothing (unverified in a live Codex session). `/orgsync:ask` and `/orgsync:share` are removed. The new `/orgsync:chat` messages a teammate or an AI employee you answer for, and likes or comments on a company story, only after your yes to the exact words; `/orgsync:today` and `/orgsync:team` now mention unread chats. Your AI can also read who is who in the company (members) and the plan and credit left, both free. A company's offer varies: a feature it does not have answers "unavailable", and your AI says so plainly.

Plugin 0.19.0 gives every OrgSync command the same short ground rules, so a command keeps them even when your AI has not
loaded the core skill. When you state a company fact that an accepted decision contradicts, or your AI's draft does,
your AI now says so in one sentence and offers a choice: use the company decision, or flag the decision as outdated,
which reports it under your name and changes nothing until an Owner or Decision approver acts. It raises each decision
once per conversation, and your choice stands. Ask company questions in your own words: `/orgsync:ask` now leads to
the core skill and `/orgsync:share` to `/orgsync:decide`, for this one version. `/orgsync:interview`, `/orgsync:refresh`
and `/orgsync:first-customers` are gone; `/orgsync:import` and `/orgsync:guide` do their jobs. In ChatGPT each skill
has a narrower description, so it starts only for its own job.

## Choices, suggestions and clearer approvals

Plugin 0.22.0 lets a decision request offer two to four options for the person deciding to pick from, with your own
recommendation shown under your name if you give one; picking answers the request and changes no company knowledge until
a decision is shared. Your AI employee can suggest work for its goal, which you adopt or put aside, and its routine
shares for one goal show as one line. To approve an AI employee's request, your AI now opens OrgSync's own prompt even
after you said yes in chat, or gives you the full link to its approval page. "I'll take it and start now" is one
preview and one yes. Capture never saves anyone's beliefs, politics, origin, sexuality, health data, criminal record
or information about children. In Codex and the ChatGPT desktop app, OrgSync's hooks now show their names when you review
them, and they no longer flag a decision that only shares a couple of words with what your AI wrote. In the ChatGPT
desktop app, ask "Get started with OrgSync" on the Work tab.

## AI teams

Plugin 0.23.0 knows that an AI employee can lead AI employees of its own, up to three levels below a person, each with
its own responsible person. When an AI manager asks to hire a report, the request waits on your Home in OrgSync's web
app; bring it to your AI and it asks whether to approve or decline, then OrgSync's own prompt shows you the exact
request, and a yes in chat never decides it. Ask what an AI employee and its team are working on and your AI reads its
work and everyone's below it. Pausing an AI manager also pauses its team. Your AI never guesses who reports to whom:
the Team page in the web app draws people and AI employees as one chart, with the computers they run on. This needs an
OrgSync server with AI teams; an older server has no hire requests to decide.

## Weekly review

Run `/orgsync:review` each week to revisit priorities, report what was done and what moved each goal, share chosen decisions, make a call on each goal and choose one to three priorities. An Owner also sees members' latest reviews, grouped by supported company goal while keeping each author and their evidence. Unlinked check-ins stay visible. One confirmation saves the review and attempts selected shares. Saving is free; admitted publications are charged once ready. Partial shares keep the saved review. Calls of stop or done need a separate confirmed goal change.

Research uses your AI app's own search on request, with at most two sourced ideas. An accepted idea becomes a priority. Weekly reminder emails are optional per company in Settings, Account. They name the company and contain counts, with an unsubscribe link that works without signing in.

## Update the plugin

- **Claude Code:** in a terminal, run `claude plugin marketplace update orgsync`, then `claude plugin update orgsync@orgsync`, then restart Claude Code.
- **Claude Desktop:** open **Settings › Plugins › OrgSync**. It shows the installed version and an **Update** button when a newer version exists. A "Couldn't check for updates" message in the Code tab comes from Claude Desktop itself. If the OrgSync plugin page shows the latest version, nothing is wrong. The latest version is listed in the plugin repository, `orgsync-ai/plugins`.
- **claude.ai:** the OrgSync marketplace can stay on an older version until you choose **Check for updates** for it.
- **ChatGPT:** after OrgSync adds or changes tools, ChatGPT keeps the old list until you open the OrgSync connection in ChatGPT's settings and choose **Refresh tools**. If ChatGPT's permission prompt calls the confirmation code that your AI sends after your yes "suspicious content", that is the one-time code OrgSync issued for the exact change you just approved. Allow it only if you just said yes to that change; otherwise decline, and nothing changes.
