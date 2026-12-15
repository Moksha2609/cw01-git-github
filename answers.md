# Part 4 - Knowledge Check

## 1. What is a .gitignore file, and why is it important?

The `git status` command shows the state of the working tree and can help confirm that a `.gitignore` rule is excluding untracked files. A `.gitignore` file lists patterns for files and directories Git should normally leave untracked. This keeps generated files, local settings, and potentially sensitive material out of ordinary commits. Examples include `node_modules/`, `*.log`, and `.env`. Already tracked files remain tracked until removed from the index.

## 2. How do you compare two commits?

The `git diff` command compares the contents of two commits. Run `git diff <older-hash> <newer-hash>` to see the changes from the first commit to the second. Use `git log` to find the hashes and `git diff --stat <older-hash> <newer-hash>` for a summary of changed files.

## 3. What is HEAD?

The `git checkout` command can move HEAD to another branch or commit. HEAD normally points to the current branch, which points to its latest commit. Checking out another branch changes which branch HEAD points to. A new commit advances the current branch, and a reset can move its tip to another commit. In detached HEAD state, HEAD points directly to a commit.

## 4. How do you discard changes to a file?

The `git restore <file>` command discards unstaged changes to that file by restoring its working-tree contents from the index. Any staged version remains in the index. The discarded unstaged edits may be difficult to recover, so check `git diff` first. To unstage a file while retaining its working-tree edits, use `git restore --staged <file>`.

## 5. How does reverting a commit differ from resetting?

The `git revert <commit-hash>` command creates a new commit that reverses the changes introduced by the specified commit. The original commit remains in history, which makes reverting useful for shared branches. `git reset <commit>` moves the current branch pointer and can also change the index and working tree depending on the mode. Resetting shared history can disrupt collaborators.
