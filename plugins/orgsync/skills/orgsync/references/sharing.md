# Sharing with the company

Share only when the person asks, or says yes when you offer; a captured item ([below](#captured-items)) is saved
privately, never shared, until they do. A shared source is readable by every current company
member and their AI apps, under the person's name, and starts as reported information; only an Owner or Decision
approver makes it an accepted decision. Each publication uses company credit once it is ready.

## Write each draft

- **One draft per decision**, rule, commitment or owner: a title that names it, a short accurate summary, and only
  the excerpts that support it. Never a whole document, a transcript, secrets or credentials.
- **Origin.** Put a link to the original in `sourceOrigin` when there is one. For a local or attached file, use its
  file name and section, such as "handbook.md#tune-up-prices", never its path on this computer. For a past chat, use
  the app and date, such as "Claude chat, 14 Sep 2026", never a chat link. For answers the person gave here, use
  "OrgSync interview".
- **Area.** Suggest one `area` (`sales_marketing`, `finance`, `legal`, `product`, `hiring_people` or `operations`)
  and show it, so the person's yes to the sharing confirmation is their agreement. Leave it out when none fits.
- **Tags.** Suggest up to five company tags that fit, such as the team or project the decision concerns, and show each
  by its label, so the person's yes covers them too. Take them only from the `tags` that free `list` with `what: "frameworks"`
  returns with `status: "active"` and pass their IDs as `tagIds`; never make one up. Leave tags out when none fit. Tags help
  people notice a decision; they grant no access. A member who needs a new tag asks an Owner (/orgsync:request).
- **Way of working.** Set `classification: "way_of_working"` only when the person deliberately agrees the draft is how
  the team works; an area, title or folder alone never makes a practice. Its `scope` is `company` unless the person says
  it is for a `team` (a manager's direct reports) or `department` (that manager's whole branch); then pass
  `scopeManagerPersonId`, a person, never an AI employee. Scope decides whose AI apps see it first, never who may read
  it. To share a narrower procedure wider, the person's yes makes a new draft at the wider scope with `promotedFrom`
  naming the narrower `sourceId`; it is reviewed afresh, and nothing is promoted by itself.
- **Spec.** A spec describes what to build or deliver, such as a product spec or a plan, in versions. When the person
  wants one shared, set `classification: "spec"` (an `area` is optional) and, in `restsOn`, the company sources it rests
  on, each `sourceId` at the current `revision` that free `list` or `readSource` shows. It is shared and reviewed like any
  draft, and only a person publishes it, after reading it; an AI employee's spec waits for its responsible human to open
  and approve it on its own. A later version is a correction (`proposeCorrection`), which keeps what it rests on as it was, so a
  moved source stays flagged. When the person has checked the spec against the sources that moved, an Owner or Decision
  approver's own correction may set `repinRestsOn` with `decision: "accept"`: the confirmation lists each source it
  moves to its current revision, and their yes covers exactly those. A spec is never a lesson, so leave `learnedFrom` out. On `specs_unavailable`, share it as an ordinary
  draft without `classification` or `restsOn`; on `spec_rests_on_unavailable`, read the sources again and use their
  current revisions.
- **Private-looking material.** Set `privacyConcern` to `private_page`, `direct_message`, `personal_information` or
  `other_private_material` when it fits; otherwise `not_flagged`, which never means checked as safe.

## Check for a decision it replaces

Call `list` with `what: "decisions"`, and again with `view: "mine"`, and look for one on the same topic. Open a likely
match with `readSource`. For a fix to the same record, follow [managing sources](sources.md). When a new decision
extends an earlier one, name it in the preview ("extends Refund approvals"). When it replaces one, ask "Replace
Refund approvals?" in the share confirmation. Name the earlier decisions in that entry's `replaces` (their `sourceId` and current `revision`, up to 5, each source
once per batch). An Owner or Decision approver may also set `accept` to share, accept and replace under the same yes.
The confirmation numbers the replacements in `offeredReplacements`: list each by `n` and title, ask which to keep, and
repeat with the key and the kept numbers as `replaceSelection` (`[]` for none). Anyone else's `replaces` is a
suggestion an approver applies.

**OrgSync's conflict check.** A preview may carry `conflictCheck`: current decisions its AI check judged the new text
`conflicts` with, `supersedes` or repeats (`duplicate`), or, when `status` is `deterministic_only`, the closest by
wording under OrgSync's own note. Show each line with its `verdict` and `note`, and say once, in the `notice`'s words,
that it is OrgSync's AI check and may be wrong. Each is also an
`offeredReplacements` entry with `origin` `check`, never ticked. Ask which to replace (`replaceSelection`) and which
`conflicts` to flag for an Owner or Decision approver to look at (`flagConflicts`), by `n`, in the one question that asks
for the yes to share ("Share it, and for the conflict: replace it, flag it for an Owner or Decision approver, or leave
it alone?"; never a second question): a plain yes replaces and flags nothing, and an offer is one or the other. Pass both with the key and `confirmationHash` on the confirming call,
whether it is a `shareDrafts` entry, `decide` or `proposeCorrection` with `decision: "accept"`; in OrgSync's own prompt
the person ticks them there, so pass neither. On `conflict_check_changed`, show the new check and ask again.

## Share one or several

1. Call `submitDraft` for each draft. Each saves privately and asks nothing; keep its `draftId`, `revision` and
   `payloadHash`. When `readPicture` has `draftGoalLinks` and the draft serves one of the company's active goals or the
   person's own, add `goal` with its `objectiveId` (and `keyResultId`, or null); it sits beside the draft, outside its
   revision, and the source keeps it. Without `draftGoalLinks`, leave `goal` out.
2. Call `shareDrafts` once with up to 20 entries in `drafts` straight away, without asking first. In the one message
   that asks for the yes, show each draft as one numbered line, as [In conversation](../SKILL.md#in-conversation)
   limits it: its title and summary, then area, way-of-working mark, tags by label, any privacy mark and the decision
   it extends in a few words. For pending drafts say once, using `confirmation.companyName`, "Private now. Once shared:
   everyone at Acme." Mark already shared revisions separately. End with one question ("Share
   all, or drop which numbers?"), with any conflict-check lines under their draft. On a yes, repeat the same drafts with the returned `idempotencyKey`, as the ground
   rules describe. A drop or change makes a new preview for what remains: edit the draft with `submitDraft` and call
   `shareDrafts` again.
3. When the person said yes to your offer to share, that yes was to the offer, not the text: go straight to the
   preview message, which asks for one more yes, and ask nothing in between.
4. Report `results` in one line ("Shared 3; 1 stayed private: too long"). A decline leaves them all private; never try
   another route to share that revision. When the prompt closed without an answer (`reason: "cancelled"`), the drafts are
   saved and wait for the person: say so in one line and do not ask again yourself. Some apps answer OrgSync's prompt on their own without showing it, so never say
   the person declined: say OrgSync's prompt was declined. If they say they never saw a prompt, give them the AI apps
   settings link from `nextStep`, where they can switch this connection to confirm in the chat; share again only after
   they switch and ask. A publication is ready only when `status` with its `operationId` says so.

**Read a private draft before sharing.** Free `list` with `what: "drafts"` finds the author's pending drafts.
For the full summary and every excerpt, give the author a [Read my draft] link to
https://orgsync.co/api/v1/companies/<companyId>/home/drafts/<draftId> using `companyId` from `status` and the
listed `draftId`. Only the signed-in author can open it. It shows JSON. Never ask for their session or use a share
request to read the text. The share preview is shortened. If they cannot open the draft, keep it private.
Before sharing, list it again. If the `revision` or `payloadHash` changed, show the new draft and ask again.
Use `discard` with its `draftId` and `revision` to erase one at their request.

## Captured items

When capture is on, the person's AI saves decisions from their sessions as captured items: private drafts in their
own queue, deleted 7 days after they were saved unless shared. Only they see them. The picture's `capture` counts
them (`queued`, and `expiringSoon` for those deleted soon); in `list` with `what: "drafts"` and in the picture's
pending drafts a captured item carries `capturedFrom`, the app it came from.

- **Share from the queue in one batch.** "Share all", numbers they pick, or skip: call `shareDrafts` with the chosen
  items as entries, exactly as [Share one or several](#share-one-or-several) describes, one preview and one yes for
  the batch. Check each for a decision it replaces first. Saying "share all" was a yes to the offer, not to the text.
- **Editing an item.** Save the edited text with `submitDraft` as a new captured item, with the same `capture` and its
  `session`, then `discard` the original with its `draftId` and `revision`, so forgetting the session still covers it.
  Then preview the new one.
- **Skip** leaves them to expire; `discard` erases one now. Forgetting a whole session is /orgsync:capture.
- A captured item is only a suggestion the person's AI made: show it as theirs to check, never as decided.
