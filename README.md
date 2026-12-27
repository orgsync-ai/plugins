# OrgSync plugins

This repository is OrgSync's plugin marketplace. Its one plugin, [OrgSync](plugins/orgsync/README.md), brings your
company's shared decisions, goals and ways of working into Claude Code, Claude Desktop, claude.ai, Codex and ChatGPT:
cited answers, sources you can open, and sharing or changes that you approve yourself.

You need an OrgSync account and a membership in your company's OrgSync ([orgsync.co](https://orgsync.co)). OrgSync
works during a free trial or on a paid plan; see [pricing](https://orgsync.co/#pricing).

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

1. Add the OrgSync connector first, with the steps for "Claude Desktop or Claude on the web" in OrgSync under
   **Settings › AI apps**. On a Claude Team or Enterprise plan, an owner of your Claude organization adds connectors;
   you then connect with your own OrgSync account.
2. Open **Customize › Plugins**, choose **Add › Add marketplace › Add from a repository**, enter
   `https://github.com/orgsync-ai/plugins`, and choose **Sync**. Then choose **Add** beside **OrgSync**.
   Its **Connectors** tab shows OrgSync as connected, because the plugin uses the connector you added.

A plugin added to your Claude account also reaches Claude Code when you are signed in with that account.

## Install in Codex

1. Connect OrgSync first, with the Codex steps in OrgSync under **Settings › AI apps** (`codex mcp add` and
   `codex mcp login`). A Codex plugin can't carry OrgSync's sign-in client, so the connection comes from those steps.
2. Install the plugin:

   ```sh
   codex plugin marketplace add orgsync-ai/plugins
   codex plugin add orgsync@orgsync
   ```

   Start a new Codex session to load it. Codex asks you to review the plugin's hooks once, in `/hooks`; the plugin's
   README says [what they do](plugins/orgsync/README.md#codex-and-chatgpt-desktop-hooks).

## Install in ChatGPT

In the ChatGPT desktop app, on any plan:

1. Open **Settings › Plugins › Add** and add a custom MCP: name it OrgSync, choose **Streamable HTTP**, paste
   `https://orgsync.co/mcp`, leave everything else empty and choose **Save**. No client ID is needed.
2. On the **MCPs** tab, sign in to OrgSync.
3. On the **Marketplace** tab, add `orgsync-ai/plugins`, install OrgSync and turn it on. Allow its hooks when asked.
4. Start a new chat on the **Work** tab, not **Chat**, and ask "Get started with OrgSync". To pick it yourself, type
   `$` and choose OrgSync's `get-started`.

The app's **Chat** tab, like chatgpt.com on Free and Plus plans, can't reach OrgSync. In a Business, Enterprise or Edu
workspace, follow the chatgpt.com steps in OrgSync under **Settings › AI apps** (a custom MCP server with OrgSync's
client ID), then download
[orgsync-chatgpt.zip](https://github.com/orgsync-ai/plugins/releases/latest/download/orgsync-chatgpt.zip) and choose
**Plugins › Add › Upload plugin archive**.

## Start here

Run `/orgsync:get-started` after connecting; in ChatGPT or Codex, ask "Get started with OrgSync". It checks the
connection, welcomes you by role, asks three quick choices and takes you to a useful first step.

| Command | What it helps you do |
| --- | --- |
| `/orgsync:today` | See what needs you and what changed, then work through it |
| `/orgsync:decide` | See what is already decided before you decide, then record or share the decision |
| `/orgsync:request` | Ask a teammate for something, or act on a request someone sent you |
| `/orgsync:meeting` | Turn meeting notes into decisions, follow-ups and goal updates |
| `/orgsync:team` | See how the team is doing, or prepare a one-on-one |
| `/orgsync:goals` | Set, change or close goals and key results |
| `/orgsync:review` | Run your weekly review |
| `/orgsync:todo` | Keep private to-dos and reminders for your work |
| `/orgsync:chat` | Message a teammate or your AI employee, or comment on a company story |
| `/orgsync:import` | Bring your company's existing decisions in |
| `/orgsync:guide` | Choose one useful next goal, or plan your first customers |
| `/orgsync:feedback` | Tell the OrgSync team what is missing or broken |

You can also ask in your own words, such as "let's do my weekly review" or "what did we decide about refunds?". The
[plugin's README](plugins/orgsync/README.md) explains each command, what the plugin does on your computer and what it
sends to OrgSync.

## What's new

- **0.29.1** (December 27, 2026). When OrgSync saves suggestions from your Claude Code conversations, text copied from a terminal
  now goes without its color codes, which made OrgSync turn the suggestion down. More passwords and keys are masked before
  anything is sent, also ones split by characters nobody can see. If OrgSync can't be reached, a suggestion waits up to a
  day and goes only to the company it was found in. Suggestions that 0.29.0 left waiting are dropped once when you update.
- **0.29.0** (December 26, 2026). A short morning brief your AI can send before work, set up from
  `/orgsync:get-started`. `/orgsync:today` keeps your first weekly priority in view and says when all is clear. After you
  answer a teammate's question, your AI can offer to save it as a company decision, and one answer closes the question.
  Before your yes, your AI shows everything it covers.
- **0.28.1** (December 24, 2026). Clearer documentation and skill wording; no new commands.
- **0.28.0** (December 18, 2026). `/orgsync:guide` fits its suggestions to your company's stage, and
  `/orgsync:get-started` can ask an Owner or Decision approver which stage fits. Your AI keeps cash, runway and revenue
  figures out of goals and shared drafts, because every member can read those. `/orgsync:today` follows OrgSync's own
  order of what needs you and says when something could not be checked. Before you share a draft, you can open its full
  text.
- **0.27.0** (December 7, 2026). New `/orgsync:chat`. `/orgsync:today` and `/orgsync:team` put people waiting on you and
  goals at risk first, and mention unread chats. When you share or accept a decision, OrgSync may list current
  decisions it conflicts with, and you choose what to do. Your AI can look up who is who in the company and the credit
  left. `/orgsync:ask` and `/orgsync:share` are gone: ask in your own words, and share with `/orgsync:decide`.

Changes to OrgSync itself are listed under "What's new" in [Help](https://orgsync.co/help).

## Update the plugin

- **Claude Code:** in a terminal, run `claude plugin marketplace update orgsync`, then
  `claude plugin update orgsync@orgsync`, then restart Claude Code.
- **Claude Desktop:** open **Settings › Plugins › OrgSync**. It shows the installed version and an **Update** button
  when a newer version exists.
- **claude.ai:** the OrgSync marketplace can stay on an older version until you choose **Check for updates** for it.
- **Codex:** run `codex plugin marketplace upgrade`, then start a new session.
- **ChatGPT, uploaded archive:** on the plugin's page, choose **More actions › Upload new version** and upload the
  latest archive.
- **ChatGPT, after OrgSync adds or changes tools:** open the OrgSync connection in ChatGPT's settings and choose
  **Refresh tools**.

The latest version is the newest [release](https://github.com/orgsync-ai/plugins/releases) in this repository.

## Help

[Help](https://orgsync.co/help) covers every feature and
[common problems](https://orgsync.co/help#troubleshooting). See also the [privacy notice](https://orgsync.co/privacy),
[terms of service](https://orgsync.co/terms) and [security](https://orgsync.co/security). The plugin's files are under
the [MIT license](LICENSE).
