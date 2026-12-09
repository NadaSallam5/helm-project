# GitHub handoff

The repository uses the `main` branch, LF line endings, an MIT license, and GitHub Actions checks for chart lint/render validation, deck generation and packaging. Generated `docs/index.html` and the bundled chart archive are intentionally committed so the workshop can be viewed immediately. Build output, installed dependencies, local tools and common credential files are ignored.

## After the WSL transfer

```bash
cd ~/helm-zero-to-production
git status --short --branch
npm ci
node scripts/validate.cjs
npm run deck
```

The validation command requires Helm 3.19.0 on your WSL PATH. See prerequisites.md for setup. Installing dependencies again in WSL refreshes anything that depends on the operating system. Local rendering checks do not need a cluster.

The transfer script creates the first commit using your existing WSL Git identity. If none is configured, it prompts for a name and email and stores them only in this repository. A verified GitHub noreply email is fine. It never configures credentials or publishes a repository.

## Create a GitHub repository when you are ready

If GitHub CLI is installed and authenticated, this creates a **private** repository and records the origin remote, then pushes your committed main branch:

```bash
gh auth status
gh repo create helm-zero-to-production --private --source=. --remote=origin
git push -u origin main
```

Change `--private` to `--public` only if you want public portfolio visibility. Review your Git author email and content before publishing. Do not run the creation command if you already created the remote repository.

For a repository already created in the GitHub website, copy its actual SSH or HTTPS URL when prompted:

```bash
read -r -p 'Existing GitHub repository URL: ' github_remote_url
git remote add origin "$github_remote_url"
git push -u origin main
```

If origin already exists, inspect `git remote -v` instead of adding it again. Prefer an empty GitHub repository; initializing it with a separate README introduces unrelated history. SSH or GitHub credential helpers handle authentication; never embed tokens in a remote URL or commit them.
