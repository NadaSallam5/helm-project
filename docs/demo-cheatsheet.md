# Live demo command sheet

Run from the repository root in Bash after setup. Keep this file beside the deck. Full explanations and expected results are in the four lab READMEs. Verify your context is the disposable Minikube `future-makers` profile before starting. Initial cluster setup is in docs/prerequisites.md; keep cluster creation outside the four-hour teaching schedule.

```bash
minikube status -p future-makers
kubectl config use-context future-makers
```

## Existing chart (00:45–01:20)

In a separate terminal:

```bash
node scripts/serve-repo.cjs
```

In the demo terminal:

```bash
kubectl config current-context
helm repo add future-makers http://127.0.0.1:8879
helm repo update
helm search repo future-makers --versions
helm show values future-makers/future-web --version 0.1.0
helm install demo future-makers/future-web --version 0.1.0 -n fm-demo --create-namespace --wait --timeout 180s
helm list -n fm-demo
helm status demo -n fm-demo
kubectl -n fm-demo get deploy,svc,pods
kubectl -n fm-demo port-forward svc/demo-future-web 8080:80
```

Open localhost:8080. Stop port-forward with Ctrl+C, then continue:

```bash
helm upgrade demo future-makers/future-web --version 0.1.0 -n fm-demo --set replicaCount=2 --set-string page.title='Upgraded release' --wait --timeout 180s
helm history demo -n fm-demo
kubectl -n fm-demo get deployment demo-future-web
helm rollback demo 1 -n fm-demo --wait --timeout 180s
helm history demo -n fm-demo
kubectl -n fm-demo get deployment demo-future-web
helm uninstall demo -n fm-demo
```

## Custom chart (01:30–02:15)

```bash
kubectl create namespace fm-plain --dry-run=client -o yaml | kubectl apply -f -
kubectl apply -n fm-plain -f labs/02-custom-chart/plain/
kubectl -n fm-plain rollout status deployment/plain-web --timeout=180s
mkdir -p build
cp -R challenges/starter build/my-chart
helm lint build/my-chart
helm template custom build/my-chart
```

Edit build/my-chart incrementally using Lab 02. Open the complete reference templates to explain helpers, conditions, loops and indentation. Then deploy the reference:

```bash
helm lint charts/future-web --strict
helm template custom charts/future-web -n fm-custom > build/custom.yaml
helm upgrade --install custom charts/future-web -n fm-custom --create-namespace --wait --timeout 180s
kubectl -n fm-custom port-forward svc/custom-future-web 8080:80
```

Stop port-forward before continuing.

## Environments (02:15–02:35)

```bash
node scripts/validate.cjs
helm upgrade --install web charts/future-web -n fm-dev --create-namespace -f charts/future-web/values-dev.yaml --wait --timeout 180s
helm upgrade --install web charts/future-web -n fm-test --create-namespace -f charts/future-web/values-test.yaml --wait --timeout 180s
helm template web charts/future-web -n fm-prod -f charts/future-web/values-prod.yaml > build/prod.yaml
helm get values web -n fm-dev --all
```

Inspect build/prod.yaml: HPA minimum 3, CPU 500m, memory 512Mi, no fixed Deployment replicas. PROD stays render-only unless metrics-server is prepared.

## Packaging and GitOps (02:35–02:55)

```bash
helm package charts/future-web -d build
helm show chart build/future-web-0.1.0.tgz
```

Run the isolated local GitOps simulation block in labs/04-gitops/README.md. Explain that Argo CD renders Helm but owns lifecycle; Git revert and reconciliation replace Helm CLI rollback for its applications. Do not install Argo CD during class.

## Briefing and independent work

At 02:55 open challenges/README.md. At 03:00 leave the 60-minute checkpoint slide visible and let learners work. Written reflection occupies 03:55–04:00. Optional group discussion is after 04:00. Cleanup commands are in docs/cleanup.md.
