# Git Practice Tasks

A tiny task list with a vanilla HTML/CSS/JavaScript frontend and a fake Node.js backend. Tasks live in memory, so they reset whenever the server stops.

## Run

Install Node.js 18 or newer, then run:

```sh
node server.js
```

Open http://localhost:3000. Stop the server with Ctrl+C.

Run the backend tests with:

```sh
node --test
```

## Git ideas

- Initialize a repository with `git init` and make your first commit.
- Create a branch and change the colors or page title.
- Add a feature, like a button to clear completed tasks.
- Try merging your branch and viewing the history with `git log --oneline`.

### More challenges

Figure out which Git commands to use for each challenge:

1. Change the page title and a color, then inspect which files changed and what changed in each file.
2. Stage only one of those files and inspect the difference between staged and unstaged changes.
3. Commit the staged file, then commit the remaining change separately.
4. Create a branch for a new feature, switch to it, and add an empty-list message.
5. Temporarily set aside an unfinished change, switch branches, then return and bring the change back.
6. Make conflicting changes to the same line on two branches, merge them, and resolve the conflict.
7. Find an earlier version of a file and compare it with the current version.
8. Make a change you don't want to keep and discard it without affecting other changes.
9. Create a commit that reverses an earlier commit while keeping both in the history.
10. Add a tag to a commit and find it later in the project history.
