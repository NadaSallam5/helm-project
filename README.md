# Helm: From YAML to Production

Future Makers • A reusable four-hour workshop for fresh graduates with basic Kubernetes knowledge.

Build a chart, inspect its output, deploy it safely, and explain who owns changes in a GitOps workflow. Neutral branding, original diagrams, no credentials, no company material, and no paid service required. This is a teaching baseline, not a certified production deployment.

## Start here

1. Open **docs/index.html** in a browser. Use arrows to navigate, F for full screen and P for presenter mode. The generated HTML embeds diagrams and logo and needs no network.
2. Read [prerequisites](docs/prerequisites.md), then [instructor guide](docs/instructor-guide.md) and the [live demo command sheet](docs/demo-cheatsheet.md).
3. Run commands from this repository root in **Linux or Windows WSL2 Bash**. Native PowerShell is supported for deck building; lab shell blocks use Bash.
4. Follow labs 01 → 04. Start the [independent challenge](challenges/README.md) at 03:00.

## Schedule

| Time | Activity | Minutes |
|---|---|---:|
| 00:00–00:20 | Why Helm: duplicated DEV/TEST/PROD manifests | 20 |
| 00:20–00:45 | Fundamentals and rendering | 25 |
| 00:45–01:20 | Existing chart live demo | 35 |
| 01:20–01:30 | Break | 10 |
| 01:30–02:15 | Build a custom chart | 45 |
| 02:15–02:35 | Multi-environment deployment | 20 |
| 02:35–02:55 | Production and GitOps | 20 |
| 02:55–03:00 | Exercise briefing | 5 |
| 03:00–04:00 | Independent lab, including written reflection | 60 |

Exactly 60 minutes are reserved for independent hands-on work. There is no instructor-led interruption in that hour. Learners record a written self-debrief at 03:55–04:00; an optional group discussion starts after the four-hour session.

## Presentation and branding

Marp gives us one reviewable Markdown source with `---` slide separators, speaker notes, and browser/VS Code slide navigation. Content lives in **docs/slides.md**, styling in **docs/themes/future.css**, and original SVGs in **docs/assets/**. There is no root slides folder.

With Node.js 22.16.0 and npm available:

```bash
npm ci
npm run deck
node scripts/serve-repo.cjs
```

The last command serves charts, not slides; stop it with Ctrl+C. To preview slides, open docs/index.html, or run `npx marp docs/slides.md --theme-set docs/themes/future.css --preview`. VS Code users can install **Marp for VS Code**, open the Markdown preview and register docs/themes/future.css in `markdown.marp.themes`.

Replace **docs/assets/logo/logo.svg** (keep its SVG filename), change CSS variables for colors/fonts, then run `npm run deck`. No content changes needed. Use installed system fonts for offline use. Remove the CSS background-image to hide the logo. The HTML must be rebuilt after any content, theme or logo change.

Optional `npm run deck:pdf` and `npm run deck:pptx` need a supported Chrome/Edge/Firefox browser and local-file access. They are optional exports, not the editable source; PPTX slides are rendered images. Neither export is needed to teach.

## Repository map

| Location | Purpose |
|---|---|
| docs/ | Deck, theme, SVGs, instructor guide, setup, sources, troubleshooting |
| charts/future-web/ | Complete reference chart, all three environment files |
| docs/chart-repository/ | Bundled pinned chart archive and index for the demo |
| labs/01-helm-basics/ | Repository and release lifecycle |
| labs/02-custom-chart/ | Plain YAML → reusable chart |
| labs/03-multi-environment/ | DEV, TEST, PROD and HPA |
| labs/04-gitops/ | Local simulation and optional Argo CD manifest |
| challenges/ | Starter, tasks, hints and checks (solutions withheld during the exercise) |
| scripts/ | Deck build, local chart server and validation |

## Checks

```bash
node scripts/validate.cjs
helm package charts/future-web -d build
# With an available cluster, validate against the actual API:
kubectl create namespace fm-check --dry-run=client -o yaml | kubectl apply -f -
kubectl apply --dry-run=server -n fm-check -f build/dev.yaml
```

Offline checks lint/render all environments, parse YAML, check selectors, resource requests, HPA replica ownership, and optional Ingress rendering. They do not replace Kubernetes API validation. CI runs offline checks, deck build and package; server validation requires a cluster. See [validation record](docs/validation.md) for checks actually executed during authoring.

## Reproducibility and limits

Teaching pins: Helm 3.19.0, Minikube 1.37.0, Kubernetes/kubectl 1.34.0, Nginx 1.28.0-alpine, Marp CLI 4.2.3. The official Helm compatibility table supports Helm 3.19.x with Kubernetes 1.31–1.34. These historical pins give consistent workshop behavior; they are not a recommendation to deploy old versions in a real production system. Review current patches and image scanning before real use. See [sources and version rationale](docs/sources.md).

No public chart is required: the demo uses our bundled **future-web 0.1.0** chart as a self-contained fallback. Offline deck viewing and chart rendering need no network after installing tools. Cluster creation and first image pull require network or preloaded images. HPA needs a functioning metrics-server; Ingress needs a controller. Both are optional extensions.

## Cleanup

See [cleanup](docs/cleanup.md). Use only workshop namespaces and a disposable cluster. Do not run these exercises against a company cluster.

## GitHub setup

See [GitHub handoff](docs/github.md) for the WSL transfer, initial commit and remote setup. No remote repository has been created or pushed.

## Switch presentation themes

See [theme build and preview instructions](docs/branding.md). `npm run deck:personal` builds the public deck; `npm run deck:corporate` builds the private local corporate deck when the authorized branding kit is available. Run `npm run check:public` before pushing. Corporate references, theme, assets and exports are excluded from Git.
