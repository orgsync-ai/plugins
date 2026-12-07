# When OrgSync doesn't know

A search can miss a decision worded differently from the question. On `unknown`:

1. Check free `list` with `what: "decisions"`, and `what: "ways_of_working"` for how something is done. If a title
   clearly covers the question, open it with free `readSource`, answer from its content and cite its title and status.
2. When the result has `archived`, it names archived sources (`archived_source`) and readable files whose titles share a
   word with the question: open a source with `readSource` and a file with `readSource` and its `fileId`, and say the
   answer came from the archive.
3. When no title fits and the result has `companyFiles`, look in company files as [Company files](files.md) describes;
   say an answer from a file is a file, not a decision, and offer once to draft a source from it.
4. Only when nothing answers the question, say plainly that OrgSync has no permitted source for it; never that the
   company has no such policy, which may exist outside OrgSync. The person asked, so this is not OrgSync talk the core
   skill rules out.

Unless this chat already shows the person's name and role, call free `status` now to learn them. Then take one path:

- **Someone else would know:** when `companyWorkProfiles` names a colleague other than the person, offer once, in one
  line: "Want me to ask Haruka?" On a yes, send an information request as /orgsync:request describes.
- **The person decides it:** when no one else is listed and the person is an Owner or Decision approver, offer in one
  line to help them decide it now with /orgsync:decide and record it for the company. Never offer to ask the person
  themselves.
- **No one is listed** for a Member: say so, and offer a request to their manager or an Owner they name.

The answer becomes company knowledge only through sharing and acceptance.
