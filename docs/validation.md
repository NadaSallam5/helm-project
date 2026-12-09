# Validation record

Authoring date: 2026-12-03. This record distinguishes executed checks from instructions for later runtime verification.

## Executed — chart checks

- Helm **v3.19.0+g3d8990f** on Windows: strict lint of the reference chart and the bundled 0.1.0 archive passed. Helm reports only the informational recommendation to provide a chart icon.
- DEV, TEST and PROD rendering against Kubernetes version 1.34.0 passed. Parsed all resulting YAML and asserted expected CPU/memory requests, matching Deployment/Service/Pod selectors, fixed DEV/TEST replicas, and PROD HPA with no Deployment replicas field.
- Rendered optional Ingress and an additional environment variable; both appeared as expected.
- Complete core learner solution passed DEV/PROD lint, YAML parsing, image/replica override checks, resource requests, target port checks, release-name isolation and selector checks.
- Packaged future-web 0.1.0 and generated its repository index.
- All supplied JavaScript scripts passed syntax checks. Generated the optional Argo CD Application with non-routable sample inputs and parsed its YAML; no application was submitted to a cluster.
- Started the bundled HTTP chart server. Using a temporary isolated Helm configuration, **repo add**, **repo update**, **search repo --versions**, and **show values --version 0.1.0** passed against localhost. No user Helm repository configuration was changed for these checks.

## Executed — presentation checks

- Installed Marp CLI **4.2.3** and YAML **2.8.1**; package-lock.json records the resolved dependency graph and integrity data.
- Built docs/index.html from the single 40-slide docs/slides.md using the separate CSS theme.
- Loaded the generated file in headless Chrome from disk. All five diagram images loaded, all 40 slide sections were present, no section overflow was detected, and the browser made **zero HTTP/HTTPS requests**.
- Visually inspected representative rendered slides for the diagram, code and exercise-table layouts. Branding placeholder, readable code and slide navigation were visible.
- Authoring Node runtime was **24.22.3**. The repository recommends/pins Node 22.16.0 for participants and CI; that exact Node runtime was not separately executed on this authoring machine.

## Not executed — cluster and optional integrations

Docker's Linux engine was unavailable on the authoring machine. No Kubernetes cluster was created and no install, upgrade, rollback, port-forward, live HPA or Ingress behavior was executed. An existing kubectl context name is not evidence of a working cluster.

Server-side Kubernetes API validation, live learner acceptance checks, OCI push/pull, GitOps reconciliation in Argo CD, and the hosted CI workflow were not executed here. The local GitOps commands are supplied as a runnable simulation, not recorded as a live controller test. PDF/PPTX export was not executed; the HTML deck is the verified presentation deliverable.

## Instructor runtime checklist

Before teaching, complete docs/prerequisites.md, run Lab 01 end to end, and confirm:

- [ ] Install reaches Ready and localhost:8080 serves the page.
- [ ] Upgrade changes replicas to 2.
- [ ] Rollback creates revision 3 and restores 1 ready replica and the page.
- [ ] DEV and TEST deploy with the expected requests.
- [ ] Server-side dry run accepts build/dev.yaml in the workshop namespace.
- [ ] The learner solution deploys in fm-challenge and passes scripts/validate-cluster.sh plus the page-response checklist.
- [ ] If demonstrating HPA live, metrics-server and kubectl top work and HPA reports valid CPU metrics.

The absence of a runtime test is a rehearsal requirement, not evidence of a failure or a claim of production readiness.

## Minikube setup update — 2026-12-08

Workshop setup now uses Minikube 1.37.0 with the Docker driver, Kubernetes 1.34.0 and a dedicated future-makers profile. Reviewed the pinned Minikube release and official start/profile, image-load, addon and delete documentation. The installed system Minikube was inspected (1.32.0); its existing default profile targets Kubernetes 1.28.3. Neither that profile nor system tools were changed. The pinned local tool setup takes precedence via PATH.

Validated Bash syntax for the changed command blocks, removed all instructional references to kind, and rebuilt both personal and private corporate HTML. Educational slide source, chart/lab application code, timing and branding remain unchanged apart from optional Minikube metrics-server setup instructions in Lab 03. Docker's socket was unavailable during this update, so no Minikube cluster creation, image load, addon deployment or live Helm lifecycle was executed. The earlier runtime-test limitations still apply.
