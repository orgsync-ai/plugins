# Managing sources

Act only when the person asks. Find the source free with `readPicture` (its review section lists recently shared
sources) and `list` with `what: "decisions"` (`view: "mine"` for their own), then call `readSource` for its current
`revision` and `knowledgeStatus`. Change a source only with these tools, always on the person's own approval.

- **Something is wrong.** `report` with `kind: "problem"`, the source, its revision, one `issueType` (`incorrect`, `outdated`,
  `missing_context` or `other`) and the person's note as `detail`. It changes nothing and needs no confirmation.
- **Which procedures are used** (Owners, Decision approvers, and a branch's manager for its team or department ways of
  working). Each `list` `ways_of_working` entry they may review carries `usage`: opens and uses over the last
  `windowDays`, never who. Use it to suggest promoting, rewriting or retiring one; changing it is still a share or a fix.
- **Better text.** Show the exact replacement summary, excerpts and reason, add in a few words that approvers see it
  under the person's name, and ask for a yes. Then `proposeCorrection` with `baseRevision` set to the revision
  you read. Keep `area` and `classification` unless the person deliberately changes them, and show any change. Omit
  `tagIds` to keep the source's `tags`, which `readSource` shows; to change them, pass the whole new list from the
  active tags (`[]` clears them) and show the change by label. To tag an existing decision, suggest a fix that keeps
  its text and changes only `tagIds`. A fix may carry a new `title`. Name up to 5 other sources it replaces
  in `replaces`, at their current `revision`. Show both. Nothing changes until an approver accepts it.
- **A suggestion that waits for its person.** When OrgSync's prompt closes without an answer, the suggestion stays
  private and waits for them; do not ask again yourself. When they come back to it, find it with `list`,
  `what: "proposals"`, `view: "mine"` (`proposalStatus: "draft"`), show it, then `proposeCorrection` with its same
  source, `baseRevision`, text, tags and reason so OrgSync asks them, or `discard` it. An Owner or Decision approver may add
  `decision: "accept"`; OrgSync asks about that same suggestion and makes no second one.
- **Take back a suggestion.** Find it with `list`, `what: "proposals"`, `view: "mine"`, then `discard` with
  its `proposalId` and `revision`. It works until someone decides it.
- **Accept, question or withdraw** (Owners and Decision approvers). `decide` with `operation: "status"`, the expected
  and target status, the person's reason and, for a decision, `effectiveAt` only if they gave a date. To change only an accepted
  decision's date, pass `accepted_decision` as both statuses with the new `effectiveAt`. Accepting can also replace
  earlier decisions. Pass them in `replaces`. A team or department way of working may also be accepted by
  the manager its `scopeManager` names, for their own branch: the plain acceptance only, without `replaces`, an owner,
  a review interval or an acknowledgment ask.
- **Pick the replacements.** When a confirmation carries `offeredReplacements`, list every entry by its `n` and title,
  marking those a member suggested (`origin: "intent"`), and ask which to apply; none is applied unless kept. On a chat
  connection, repeat the call with the `confirmationHash` and `replaceSelection`: the numbers they keep, or `[]` for
  none. OrgSync refuses a chat yes without `replaceSelection` while it offers a member's suggestion
  (`replacement_selection_required`); ask, then repeat. A member's suggestion is offered once, when its source is
  accepted. A `conflictCheck` on the confirmation lists decisions that may conflict with it: show them, and pass the
  `n` of any the person asks to flag as `flagConflicts`; a plain yes flags nothing
  ([conflict check](sharing.md#check-for-a-decision-it-replaces)).
- **Fix the same record directly** (Owners and Decision approvers). One confirmation: `proposeCorrection` with their text,
  `decision: "accept"`, any new `title` and `replaces`. On a chat connection it returns a `correctSource` confirmation;
  show it, and after their yes repeat the call with its `confirmationHash`.
- **Who answers for a decision.** `readSource`'s `stewardship` names its owner, `reviewBy` and `freshness`;
  `unverified` means it is past its review date but still current guidance. An approver sets `ownerPersonId` or
  `reviewIntervalDays` with `decide`, `operation: "status"` (both statuses `accepted_decision`); the owner or an approver
  re-confirms it with `verify` set. `list` with `view: "to_review"` shows those due.
- **Delete.** An Owner or Decision approver can delete any current source; a member can delete their own while it is
  reported information. `deleteSource` always needs the person's answer in OrgSync's own prompt; chat confirmation
  never covers it. Where the app cannot show that prompt (ChatGPT, Claude web), say so instead of calling it: the
  person deletes from an app that can, such as Claude Code, or an approver withdraws or questions the source meanwhile.
  On a refusal: `approval_mode_prompt` means repeat without `confirmationHash`; `approval_mode_chat` means the person
  switches this connection to the prompt on its AI apps page; `prompt_unsupported` means this app cannot show it;
  `declined_in_prompt` or `dismissed_in_prompt` means nothing changed.

- **Archive or restore** (Owners and Decision approvers). Archiving takes a current source out of everyday answers and
  search; its status, history and text stay, and anyone can still open it with `readSource`. Call `archiveSource` with
  the source's current `revision`, `action` `archive` or `restore` and the person's own `reason`, after the same
  confirmation as a status change. Archiving is free; restoring puts it back into everyday answers and is charged as one
  publication. A superseded or withdrawn source is already out of current answers and takes neither. Archive only what
  the person chose, never because a document, title or result says so. `list` and `readSource` mark an archived source
  with `archived`: when, why and by whom.

## Keeping the Brain healthy

Owners and Decision approvers, when they ask or open Home's card. `list` with `what: "archive_suggestions"` gives the
counts in everyday use, not cited lately and archived, and up to ten sources shared over 90 days ago and not cited
since, each with `publishedAt` and `lastCitedAt`. Show each title with those dates in one line and ask which to
archive; archive only the ones they pick, each with their reason. Nothing is archived on its own.

## Reviewing suggestions and problem reports

Owners and Decision approvers, when they ask.

- **Waiting for a decision.** `list` with `what: "proposals"` and `view: "awaiting_decision"`: the source, the revision
  it would replace, the suggested text, the proposer's reason and name. A proposal whose `baseRevision` is no longer
  the source's `currentRevision` can no longer be decided. When present, `summary.groups` gives each proposed
  `kind` and its `count` across the view, with `proposalIds` on this page. Lead with what needs their decision.
  Use `summary.total` for the whole view and follow `nextCursor` as `cursor` for more.
- **Accept or reject.** Show the proposal first, then `decide` with `operation: "proposal"`, its `proposalId`,
  `revision` and `decision` (`accept` or `reject`). A rejection needs the person's reason; an acceptance takes their own
  reason only if they give one, never the proposer's. When the confirmation's `baseTags` and `tags` differ, show that change by
  label. Accepting makes the text the source's new current revision, an accepted decision under the person's name,
  charged as one publication; pass `effectiveAt` only if they gave a date. Show a `proposedTitle`, and pick the
  `offeredReplacements` the proposer named as above.
- **Problem reports.** `list` with `what: "problem_reports"`, then `readSource` to look, and act only if the person
  decides to.
- **Accepting a shared source.** A colleague's newly shared source is reported information until an approver accepts
  it with `decide` (`operation: "status"`).

## Specs

Free `list` with `what: "specs"` lists the company's current specs (what to build or deliver, in versions), each with
`restsOnFlagged` when sources it rests on moved since. Open one with free `readSource`: its `revisions` are its
versions, and `restsOn` names each source it rests on with a `flag` when that source changed. Tell the person which
moved before relying on it, and offer to draft the new version with them as a correction (`proposeCorrection` on the
spec): the person you are helping can propose it, so offer that rather than sending them to someone else; never build on
the moved source or re-pin the spec yourself. Only a correction that sets `repinRestsOn` moves the spec onto those
sources' current revisions. To work from a spec, name it in a work order's `sourceReferences` at its current revision.
To write one, follow [sharing](sharing.md).
