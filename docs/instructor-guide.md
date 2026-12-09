# Instructor guide — ready to teach

Keep [the consolidated live demo command sheet](demo-cheatsheet.md) open beside the deck.

## Before participants arrive (20–30 minute rehearsal)

Open docs/index.html and this guide side by side. Run setup once in docs/prerequisites.md. Check the projector, font size, node scripts/validate.cjs and browser navigation. Start node scripts/serve-repo.cjs in a second terminal. Start the Minikube `future-makers` profile with Kubernetes 1.34.0 and preload the Nginx image before class. Confirm `kubectl config current-context` is `future-makers`; use `minikube status -p future-makers` to inspect the profile. Rehearse Lab 01 end to end; remove fm-demo afterwards so revision numbers begin at 1. Challenge solutions are withheld from this public repository until participants finish. Learners should complete setup before the four-hour clock begins.

## Run of show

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


## 00:00–00:20 — Why Helm

Slides: opening through the duplication diagram. Ask learners to name Kubernetes objects needed for a basic web app. Open labs/02-custom-chart/plain/deployment.yaml and service.yaml. Ask: “What changes in three environments? Where would a bug fix need copying?” Explain drift, repeated edits and release tracking. Helm creates ordinary Kubernetes objects; it does not replace Kubernetes knowledge.

## 00:20–00:45 — Fundamentals

Use the vocabulary, rendering and lifecycle slides. Distinguish chart version, image/appVersion and release revision with concrete numbers. Walk through the directory diagram. Predict which value wins in two -f files plus --set. Render locally before touching a cluster. Let learners explain chart versus release back to you.

## 00:45–01:20 — Existing chart live demo

Copy the command blocks in labs/01-helm-basics/README.md in order. Explain repo add/update/search/show values first (8 min); install/status/list and browser check (10 min); upgrade and inspect replicas (7 min); history/rollback/uninstall (10 min). Stop port-forward before lifecycle operations. After rollback ask why history says revision 3 rather than revision 1. If cluster access fails, render the bundled archive with helm template demo docs/chart-repository/future-web-0.1.0.tgz and compare one/two replicas via --set; explicitly say lifecycle execution is deferred, not demonstrated.

## 01:20–01:30 — Break

## 01:30–02:15 — Build a chart

Follow Lab 02. Plain YAML deployment and inspect (5 min); copy starter and open Chart.yaml/values (8 min); parameterize replicas/image (10 min); helpers/selectors/resource indentation (10 min); ConfigMap/checksum, optional if/range/Ingress/HPA (7 min); lint/render/install/port-forward (5 min). The live build can stop at Deployment + Service; reference chart contains every optional template. Keep templates short on screen and use file references rather than typing large YAML blocks live.

## 02:15–02:35 — Multi-environment

Follow Lab 03. Compare values table (5 min); render all environments and assert outputs (5 min); deploy DEV/TEST (5 min); explain PROD HPA, metrics-server and omitted replicas (5 min). PROD is render-only by default. On small laptops skip TEST deployment after showing its render. This does not affect the independent challenge.

## 02:35–02:55 — Production and GitOps

Use packaging and CI/GitOps slides. Run package/show chart (4 min); explain CI checks and their limits (4 min); run local Git revert simulation (6 min); explain Argo lifecycle ownership and secrets (6 min). Do not install Argo CD during the session. OCI and live Argo are optional follow-up material.

## 02:55–03:00 — Exercise briefing

Open challenges/README.md. Show starter copy command, required deliverables and checkpoint table. Explain that fixed three-replica PROD is the core task; HPA is stretch only. Learners may read hints; solutions are withheld until the exercise is completed. Ask everyone to confirm namespace fm-challenge (or their assigned fm-* namespace). Stop presenting at exactly 03:00.

## 03:00–04:00 — Independent work

Do not run a group walkthrough during this hour. Answer individual blockers without taking over. Suggested private checkpoints: 03:15 parameterization; 03:25 values; 03:35 installed app; 03:45 upgrade/rollback; 03:55 checks and written reflection. Learners use the last five minutes to record their own debrief in the supplied response template. At 04:00 the scheduled workshop ends. Optional instructor-led discussion is after the session.

## Debrief prompts (written within lab / optional group after 04:00)

What owns replicas when HPA is enabled? Why did rollback create another revision? Why can a GitOps controller undo a manual fix? Which checks prove only rendering, and which show the application actually works?

## Reset and contingency

Follow docs/cleanup.md, then rerun the relevant lab. Never run learner cleanup in a shared namespace. Keep docs/index.html and the bundled chart archive on a USB drive for presentation/repository outages. Without a working cluster, learners can finish render tasks but cannot claim deployment/rollback completion; record that blocker and arrange runtime follow-up. Preparation should focus on one rehearsal and preflight, not writing new material.
