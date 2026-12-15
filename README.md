# CW 01 - Git and GitHub

Coursework for MAD 4360 / 6360. GitHub username: **Moksha2609**.

## Contents

- [Knowledge check](answers.md) contains the five written answers.
- [Submission PDF](output/pdf/cw01-git-github.pdf) contains the written work and spaces for the required evidence.
- [PDF builder](scripts/build-pdf.js) rebuilds the PDF using Node.js.
- [Git practice script](scripts/git-practice.js) reproduces the assignment's branch history using a temporary local Git repository.

## Complete the evidence

The written sections are complete. The PDF is a draft until the genuine course certificate and tutorial screenshots are added. Save PNG or JPEG images in the `evidence` directory using the names below, then run `node scripts/build-pdf.js` on Windows. PNG files are converted in memory using Windows PowerShell and System.Drawing.

| File | Required evidence |
| --- | --- |
| `linkedin-certificate.jpg` | LinkedIn Learning Git Essential Training (2025) certificate showing the learner's name |
| `branching-main.jpg` | Learn Git Branching, Main - Introduction Sequence, completed, with the system clock visible |
| `branching-remotes.jpg` | Learn Git Branching, Remotes - Push & Pull, completed, with the system clock visible |
| `visualizing-git.jpg` | Entire Visualizing Git page with the command sequence, final graph, and system clock visible |

Use the learner's actual certificate and screenshots. The PDF builder displays a pending notice for each missing image. Review the final PDF and submit it through iCollege when ready. The assignment lists the deadline as September 2, 2026, at 11:59 PM.

The Main Introduction Sequence and Remote Push & Pull exercises were completed in the current browser session. The Visualizing Git command sequence was also run in its sandbox. The assignment requires screenshots of the browser and the system clock, so these still need to be captured on the learner's computer. The completed level overview and final sandbox graph were left open for that purpose. The LinkedIn course requires the learner's sign-in and completion to obtain the certificate.

The `evidence/` folder is ignored by Git to keep personal screenshots and certificates local. A rebuilt PDF will contain those images. Review it before committing or sharing it.

## Resources

- [Git Essential Training](https://www.linkedin.com/learning/git-essential-training-25677984/get-started-with-git?u=76216298)
- [Learn Git Branching](https://learngitbranching.js.org/)
- [Visualizing Git](https://git-school.github.io/visualizing-git/)

## Local practice

Run `node scripts/git-practice.js` with Git installed. The script creates a fresh repository under `tmp/` and prints the resulting history. It uses empty commits to represent the simulator's commit commands and uses explicit messages for otherwise unnamed commits.
