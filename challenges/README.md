# Independent challenge — exactly 60 minutes

## Scenario

You maintain an internal web landing page. DEV needs one small Pod, PROD needs three larger Pods. You need one chart with repeatable configuration, plus evidence that an upgrade and rollback work. All data is public sample content. Use your disposable local cluster and fm-challenge namespace.

Run from repository root in Bash. Start at 03:00. Work independently until 04:00; the final five minutes are your written self-debrief. Instructor group discussion is optional after 04:00.

```bash
mkdir -p build
cp -R challenges/starter build/student-chart
kubectl config current-context
```

The starter is syntactically valid but hardcoded. Challenge solutions are intentionally withheld until participants finish the exercise.

| Minutes | Required task | Success condition |
|---|---|---|
| 0–15 | Parameterize image, replicaCount, requests and release names/selectors | Templates read values; two release names do not collide |
| 15–25 | Add values-dev.yaml and values-prod.yaml; lint/render | DEV 1 / 100m / 128Mi; PROD 3 / 500m / 512Mi |
| 25–35 | Deploy DEV as challenge in fm-challenge; port-forward | Ready Pod and successful Nginx page |
| 35–45 | Upgrade DEV to two replicas, then rollback to revision 1 | History has revisions 1, 2, 3; restored one replica |
| 45–55 | Run validation and save evidence | Checks pass; rendered YAML and history saved |
| 55–60 | Complete written self-debrief | Explain what changed and what was verified |

## Deliverables

- build/student-chart with Chart.yaml, values.yaml, DEV/PROD values and Deployment/Service templates.
- build/student-dev.yaml and build/student-prod.yaml.
- build/student-history.txt and build/student-status.txt.
- A completed copy of response-template.md saved as build/reflection.md.

Core PROD uses **fixed replicas**, with no HPA requirement. Do not deploy PROD for this challenge. Only render it. DEV is the release you upgrade and roll back. All required image behavior can use the same pinned image; upgrading replica count is a real Helm upgrade.

## Commands to adapt after finishing your templates

```bash
helm lint build/student-chart --strict -f build/student-chart/values-dev.yaml
helm template challenge build/student-chart -n fm-challenge -f build/student-chart/values-dev.yaml > build/student-dev.yaml
helm template challenge build/student-chart -n fm-challenge -f build/student-chart/values-prod.yaml > build/student-prod.yaml
node scripts/validate-student.cjs build/student-chart
helm install challenge build/student-chart -n fm-challenge --create-namespace -f build/student-chart/values-dev.yaml --wait --timeout 180s
kubectl -n fm-challenge port-forward svc/challenge-learner-web 8080:80
```

Use a second terminal to run `curl http://localhost:8080`; then stop port-forward before upgrade. The service command assumes the requested naming convention: RELEASE-CHART, using the learner-web Chart name.

```bash
helm upgrade challenge build/student-chart -n fm-challenge -f build/student-chart/values-dev.yaml --set replicaCount=2 --wait --timeout 180s
kubectl -n fm-challenge get deployment challenge-learner-web
helm history challenge -n fm-challenge
helm rollback challenge 1 -n fm-challenge --wait --timeout 180s
kubectl -n fm-challenge get deployment challenge-learner-web
helm history challenge -n fm-challenge > build/student-history.txt
helm status challenge -n fm-challenge > build/student-status.txt
bash scripts/validate-cluster.sh fm-challenge challenge
```

If a release named challenge already exists from practice, first inspect it, then uninstall only that workshop release and reinstall to reset expected revision numbers. Use the checks in expected-outputs.md. Hints are in hints.md. Solutions will be published after participants finish the exercise.

## Optional stretch (only after core completion)

1. Add optional HPA using the reference chart pattern, minReplicas=3, omit fixed replicas when enabled. Render it; live scaling needs metrics-server.
2. Run the local GitOps simulation in Lab 04 and explain Git revert versus Helm rollback.
3. Add optional Ingress, render it and name the missing runtime dependencies.

Do not spend the core hour installing Argo CD, metrics-server or an Ingress controller. If your cluster is unavailable, complete offline work and explicitly record deployment/upgrade/rollback as blocked. Rendered files do not count as a successful runtime test.
