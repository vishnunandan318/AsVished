# Branching workflow

Use `main` as the deployable, reviewed branch. Make a short-lived branch for a focused change, then merge it back to `main` through a pull request. Branches should describe the change being made, not permanently represent a page.

## Create and publish a feature branch

Start from the latest `main`:

```sh
git fetch origin
git switch -c feature/typing-test origin/main
```

Use a descriptive name for the work, for example `feature/wedding-gallery`, `fix/rsvp-link`, or `docs/site-architecture`. Make and test the change, then publish the branch:

```sh
git add <files-for-this-change>
git commit -m "Describe the change"
git push -u origin feature/typing-test
```

Open a pull request from the feature branch into `main`. After review and merge, delete the short-lived branch on GitHub and update local `main` before starting the next change:

```sh
git switch main
git pull --ff-only origin main
git branch -d feature/typing-test
```

Replace the example branch name with the actual branch name. Do not commit unrelated or untracked work as part of a feature by accident; stage only the files for that change.

## Fetched branch snapshot

At the time this guide was written, the remote had `main` and `willyoubemyValentine`. The Valentine work is already merged into `main`; the remote Valentine branch has no unique files and is three commits behind `main`. Keep that branch as historical unless you explicitly decide to remove it. Start future work from `origin/main`, not from that old branch.
