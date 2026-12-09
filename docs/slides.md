---
marp: true
theme: future
size: 16:9
paginate: true
footer: 'FUTURE MAKERS · HELM WORKSHOP'
title: 'Helm: From YAML to Production'
description: 'A four-hour practical Helm workshop'
---

<!-- _class: lead -->
# Helm: From YAML to Production

Future Makers · DevOps workshop

One chart. Three environments. A repeatable release.

<!-- Welcome graduates who know basic Kubernetes. No company context is needed. Setup must be completed before the four-hour clock. -->

---

## What you will be able to do

- Explain a chart, release, values and revision
- Inspect and deploy an existing chart
- Build and validate a small Nginx chart
- Compare Helm rollback with GitOps rollback

Keep Kubernetes knowledge: Helm generates normal objects.

<!-- Pause for a prediction before showing the next command. Full copy/paste steps are in the matching lab README. -->

---

## Four hours together

| Time | Focus |
|---|---|
| 00:00–00:45 | Why Helm and fundamentals |
| 00:45–01:20 | Existing chart demo |
| 01:20–01:30 | Break |
| 01:30–02:35 | Build a chart and deploy environments |
| 02:35–03:00 | Production, GitOps and briefing |
| 03:00–04:00 | Independent hands-on |

<!-- Detailed segment times are in the instructor guide. The final hour is independent, including written reflection; no group walkthrough. -->

---

## Our starting point

A web app needs a Deployment and a Service.

```yaml
# labs/02-custom-chart/plain/deployment.yaml
spec:
  replicas: 1
  # ... Pod template ...
  # image: nginx:1.28.0-alpine
```

DEV needs one replica. TEST needs two. PROD starts at three.

<!-- This is a focused excerpt, not a complete manifest. Open the full runnable files in labs/02-custom-chart/plain. Ask which fields change. -->

---

## The cost of copied manifests

![width:1000px](assets/diagrams/duplication.svg)

<!-- Spend the remainder of the first 20 minutes comparing copies conceptually. Ask where a shared readiness-probe bug would need fixing. Chart reuse does not eliminate environment review. -->

---

## What Helm adds

- Package related Kubernetes resources as a chart
- Separate configuration from templates
- Track installed release revisions
- Upgrade and restore previous release configuration

Helm does not create your cluster or restore application data.

<!-- Pause for a prediction before showing the next command. Full copy/paste steps are in the matching lab README. -->

---

## Six words we will use

| Word | Meaning |
|---|---|
| Chart | Package of templates and default values |
| Release | Named installed instance of a chart |
| Repository | Place to distribute chart packages |
| Values | Inputs that customize templates |
| Template | File that renders Kubernetes YAML |
| Revision | Number in one release's history |

<!-- Pause for a prediction before showing the next command. Full copy/paste steps are in the matching lab README. -->

---

## Three different versions

**Chart version: 0.1.0** — version of the package

**appVersion: "1.28.0"** — application metadata

**Release revision: 1 → 2 → 3** — installation history

The image tag comes from values in this chart.
Changing appVersion alone does not change an explicit image tag.

<!-- Pause for a prediction before showing the next command. Full copy/paste steps are in the matching lab README. -->

---

## Chart structure

![width:1000px](assets/diagrams/structure.svg)

<!-- Pause for a prediction before showing the next command. Full copy/paste steps are in the matching lab README. -->

---

## Rendering before deployment

![width:1000px](assets/diagrams/rendering.svg)

<!-- Pause for a prediction before showing the next command. Full copy/paste steps are in the matching lab README. -->

---

## Inspect the output locally

```bash
helm lint charts/future-web --strict
helm template demo charts/future-web -n fm-demo
```

Lint catches chart issues. Template shows generated YAML.
Neither proves the cluster will accept it or the app will work.

<!-- Pause for a prediction before showing the next command. Full copy/paste steps are in the matching lab README. -->

---

## Values precedence

Lowest → highest:

1. Chart defaults (and parent overrides for dependencies)
2. First `-f` file, then later `-f` files
3. `--set` / `--set-string`

Use reviewed files for repeatable environment settings.
Later values win when the same key is set.

<!-- Pause for a prediction before showing the next command. Full copy/paste steps are in the matching lab README. -->

---

## Release lifecycle

![width:1000px](assets/diagrams/lifecycle.svg)

<!-- At 00:45 begin the existing chart demo. Rollback creates a new revision with the selected old configuration. It does not decrement history. -->

---

## Discover an existing chart

Start the bundled repository in a second terminal:

```bash
node scripts/serve-repo.cjs
```
```bash
helm repo add future-makers http://127.0.0.1:8879
helm repo update
helm search repo future-makers --versions
helm show values future-makers/future-web --version 0.1.0
```

<!-- This is the self-contained fallback instead of an external public chart. The archive is pinned and checked. -->

---

## Install and inspect

```bash
helm install demo future-makers/future-web --version 0.1.0 \
  -n fm-demo --create-namespace --wait --timeout 180s
helm list -n fm-demo
helm status demo -n fm-demo
kubectl -n fm-demo get deploy,svc,pods
```

A namespace isolates names. It is not a complete security boundary.

<!-- Pause for a prediction before showing the next command. Full copy/paste steps are in the matching lab README. -->

---

## See the application

```bash
kubectl -n fm-demo port-forward svc/demo-future-web 8080:80
```

Open **http://localhost:8080**.

Read the page, inspect Pod readiness, then stop port-forward with Ctrl+C.
No Ingress controller or paid load balancer is needed.

<!-- Pause for a prediction before showing the next command. Full copy/paste steps are in the matching lab README. -->

---

## Upgrade a release

```bash
helm upgrade demo future-makers/future-web --version 0.1.0 \
  -n fm-demo --set replicaCount=2 --wait --timeout 180s
helm history demo -n fm-demo
helm get values demo -n fm-demo --all
kubectl -n fm-demo get deployment demo-future-web
```

Predict the replica count and revision before running.

<!-- Pause for a prediction before showing the next command. Full copy/paste steps are in the matching lab README. -->

---

## Rollback and uninstall

```bash
helm rollback demo 1 -n fm-demo --wait --timeout 180s
helm history demo -n fm-demo
kubectl -n fm-demo get deployment demo-future-web
helm uninstall demo -n fm-demo
```

Rollback creates revision 3 using revision 1's configuration.
Uninstall removes release resources; the namespace stays.

<!-- Pause for a prediction before showing the next command. Full copy/paste steps are in the matching lab README. -->

---

## Break · 01:20–01:30

Ten minutes.

After the break: turn plain Nginx YAML into a reusable chart.

<!-- Resume at 01:30. Check local cluster capacity during the break if needed, but do not consume learner exercise time. -->

---

## Build the minimum chart

```bash
mkdir -p build
cp -R challenges/starter build/my-chart
helm lint build/my-chart
helm template custom build/my-chart
```

Start with Deployment + Service.
Move one hardcoded field at a time into values.yaml.

<!-- Lab 02 gives the live-build sequence. The starter is valid but hardcoded; it is deliberately incomplete as a reusable chart. -->

---

## Chart metadata

```yaml
apiVersion: v2
name: future-web
type: application
version: 0.1.0
appVersion: "1.28.0"
```

Bump chart version when releasing a changed package.
Quote appVersion so YAML keeps it as a string.

<!-- Pause for a prediction before showing the next command. Full copy/paste steps are in the matching lab README. -->

---

## Read values inside a template

```yaml
# values.yaml
replicaCount: 1
image:
  repository: nginx
  tag: "1.28.0-alpine"
```
```yaml
# template excerpt
replicas: {{ .Values.replicaCount }}
image: "{{ .Values.image.repository }}:{{ .Values.image.tag }}"
```

<!-- These are excerpts in separate files. Use the full files from the starter/reference chart rather than pasting both into the same YAML. -->

---

## Names, helpers and labels

```gotemplate
{{- define "future-web.fullname" -}}
{{- printf "%s-%s" .Release.Name .Chart.Name | trunc 63 -}}
{{- end -}}

name: {{ include "future-web.fullname" . }}
```

.Release.Name distinguishes installs. .Chart.Name identifies the package.
Service selectors must match Pod labels. Keep selectors stable.

<!-- Open the complete _helpers.tpl for trimSuffix and selector helpers. Explain why upgrade should not change the Deployment selector. -->

---

## Nested YAML without broken indentation

```gotemplate
          resources:
            {{- toYaml .Values.resources | nindent 12 }}
```

**toYaml** serializes a map.
**nindent** starts a new line and indents every line.

Render the result and inspect the surrounding YAML.

<!-- Pause for a prediction before showing the next command. Full copy/paste steps are in the matching lab README. -->

---

## Conditions and defaults

```gotemplate
{{- if not .Values.autoscaling.enabled }}
replicas: {{ .Values.replicaCount }}
{{- end }}

{{ .Values.image.tag | default .Chart.AppVersion }}
```

Use if for optional objects or fields.
Default applies when the input is empty; choose fallbacks deliberately.

<!-- Pause for a prediction before showing the next command. Full copy/paste steps are in the matching lab README. -->

---

## Loop over a small configuration map

```yaml
# values.yaml
env:
  WORKSHOP: future-makers
```
```gotemplate
{{- range $key, $value := .Values.env }}
- name: {{ $key }}
  value: {{ $value | quote }}
{{- end }}
```

Quote environment values: Kubernetes expects strings.

<!-- Pause for a prediction before showing the next command. Full copy/paste steps are in the matching lab README. -->

---

## Optional objects and configuration

- ConfigMap serves the workshop page
- A checksum annotation restarts Pods when that page changes
- Ingress is disabled by default; it needs a controller
- HPA is disabled by default; it needs metrics

Open templates/configmap.yaml, ingress.yaml and hpa.yaml.
Keep the core chart small and inspect each rendered addition.

<!-- Pause for a prediction before showing the next command. Full copy/paste steps are in the matching lab README. -->

---

## Validate before install

```bash
node scripts/validate.cjs
helm template custom charts/future-web -n fm-custom
helm upgrade --install custom charts/future-web \
  -n fm-custom --create-namespace --wait --timeout 180s
```

Render → review → API validation → deploy → observe.
A valid chart can still contain an unavailable image.

<!-- Pause for a prediction before showing the next command. Full copy/paste steps are in the matching lab README. -->

---

## One chart, three sets of values

| Setting | DEV | TEST | PROD |
|---|---|---|---|
| Replicas / minimum | 1 | 2 | 3 |
| CPU request | 100m | 200m | 500m |
| Memory request | 128Mi | 256Mi | 512Mi |
| HPA | off | off | on |

Values files live next to Chart.yaml.

<!-- Begin this section at 02:15. CPU/memory requests are per Pod. PROD minimum is 3, not an extra fixed replicas field. -->

---

## Deploy an environment

```bash
helm upgrade --install web charts/future-web \
  -n fm-dev --create-namespace \
  -f charts/future-web/values-dev.yaml \
  --wait --timeout 180s

helm template web charts/future-web \
  -f charts/future-web/values-prod.yaml
```

Use a distinct namespace for each environment.
PROD is render-only in the standard demo.

<!-- Pause for a prediction before showing the next command. Full copy/paste steps are in the matching lab README. -->

---

## HPA owns the replica count

PROD uses minReplicas=3 and maxReplicas=5.

When HPA is enabled, omit Deployment spec.replicas.
CPU utilization needs CPU requests and a working metrics API.

```bash
kubectl top pods -n fm-prod
kubectl -n fm-prod get hpa
```

Unknown metrics are a dependency problem, not proof of scaling.

<!-- These commands apply only after optional PROD deployment with metrics-server. See Lab 03 for a fixed-replica fallback. -->

---

## Package and distribute

```bash
mkdir -p build
helm package charts/future-web -d build
helm show chart build/future-web-0.1.0.tgz
helm repo index build --url http://127.0.0.1:8879
```

HTTP repositories: index.yaml + chart archives.
OCI registries: versioned chart artifacts, no index.yaml.
Lab 04 includes a local OCI exercise.

<!-- Begin production section at 02:35. Do not spend class time installing a registry; OCI is a follow-up option. -->

---

## CI and GitOps

![width:1000px](assets/diagrams/gitops.svg)

<!-- CI validates artifacts. Git review decides desired state. The controller reconciles it. Supplied CI lints/renders/packages, but does not claim live deployment validation. -->

---

## Argo CD uses Helm as a renderer

Argo CD runs Helm template rendering.
**Argo CD manages the application lifecycle.**
It does not manage Helm releases.

- Helm-managed deployment: inspect history; helm rollback
- GitOps-managed deployment: Git revert, review and reconcile

Choose one lifecycle owner for a set of resources.

<!-- Official source: https://argo-cd.readthedocs.io/en/stable/user-guide/helm/ . Run the local Git revert exercise in Lab 04. -->

---

## Secrets and production review

- Never commit passwords or put tokens in --set
- Base64 is encoding, not encryption
- Values, rendered output and release records may expose secrets
- Use an approved secret manager or encrypted Git workflow
- Review RBAC, probes, images, policies, budgets and backups

This workshop creates no application Secret.

<!-- Pause for a prediction before showing the next command. Full copy/paste steps are in the matching lab README. -->

---

## Troubleshoot from evidence

```bash
helm status web -n fm-dev
helm get values web -n fm-dev --all
kubectl -n fm-dev get pods
kubectl -n fm-dev get events --sort-by=.lastTimestamp
kubectl -n fm-dev describe deployment web-future-web
```

Separate rendering errors, scheduling, image pulls and readiness.
Use docs/troubleshooting.md for the next check.

<!-- Pause for a prediction before showing the next command. Full copy/paste steps are in the matching lab README. -->

---

## Independent challenge · briefing

At 03:00 open **challenges/README.md**.

1. Finish the starter's image, replicas, resources and names
2. Add DEV/PROD values; lint and render
3. Deploy, upgrade, rollback and verify the page
4. Save evidence and complete the written reflection

Core uses fixed replicas. HPA/GitOps are optional stretch tasks.

<!-- Spend exactly 02:55–03:00 briefing. Confirm cluster context and learner namespace. Then stop presenting. -->

---

## Your 60-minute work plan

| Lab minute | Checkpoint |
|---|---|
| 00–15 | Parameterized chart |
| 15–25 | DEV/PROD values, lint and render |
| 25–35 | Install and open the page |
| 35–45 | Upgrade, history and rollback |
| 45–55 | Validation, evidence or stretch |
| 55–60 | Written self-debrief |

Work independently through 04:00. Hints are available.

<!-- Leave this slide visible. No instructor-led debrief within the independent hour. Optional discussion starts after the four-hour workshop. -->

---

## After the workshop

- Clean up only your workshop resources
- Keep chart source, values and validation evidence together
- Review changes before promoting environments

Optional discussion after 04:00:
What did rollback restore? Who owns replicas?
What does a render check fail to prove?

<!-- Do not advance to this slide during independent work unless participants have finished at 04:00. Cleanup commands are in docs/cleanup.md. -->

---

## Reference material

- docs/instructor-guide.md — command-by-command teaching flow
- labs/ — runnable demos and expected behavior
- challenges/ — tasks, hints and acceptance checks
- docs/sources.md — official documentation and version rationale
- docs/validation.md — executed checks and runtime limits

All slide content is in this one Markdown file.

<!-- Pause for a prediction before showing the next command. Full copy/paste steps are in the matching lab README. -->
