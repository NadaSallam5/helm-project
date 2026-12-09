# Lab 03 — One chart, three environments

| Value | DEV | TEST | PROD |
|---|---:|---:|---:|
| Replicas / minimum replicas | 1 | 2 | 3 |
| CPU request per Pod | 100m | 200m | 500m |
| Memory request per Pod | 128Mi | 256Mi | 512Mi |
| HPA | off | off | on |

PROD's value file records replicaCount=3 for comparison and fixed-size fallback; when autoscaling.enabled=true the Deployment intentionally omits spec.replicas. HPA owns the count, with minReplicas=3 and maxReplicas=5. Without metrics-server, HPA CPU targets show unknown; scaling is not a successful exercise until metrics work. Requests are used to calculate utilization. Avoid competing fixed replicas.

```bash
mkdir -p build
for env in dev test prod; do
  helm lint charts/future-web -f charts/future-web/values-$env.yaml --strict
  helm template web charts/future-web -n fm-$env -f charts/future-web/values-$env.yaml > build/$env.yaml
done
node scripts/validate.cjs
helm upgrade --install web charts/future-web -n fm-dev --create-namespace -f charts/future-web/values-dev.yaml --wait --timeout 180s
helm upgrade --install web charts/future-web -n fm-test --create-namespace -f charts/future-web/values-test.yaml --wait --timeout 180s
```

PROD is a render-only demonstration in the standard class to save memory and avoid a metrics-server installation dependency. With a prepared metrics-server cluster (optional on the workshop Minikube profile, enable it before class):

```bash
minikube addons enable metrics-server -p future-makers
kubectl -n kube-system rollout status deployment/metrics-server --timeout=180s
```

Allow a short collection interval before `kubectl top` returns data. This is optional and does not change the core independent exercise.

```bash
kubectl top nodes
helm upgrade --install web charts/future-web -n fm-prod --create-namespace -f charts/future-web/values-prod.yaml --wait --timeout 180s
kubectl -n fm-prod get hpa
kubectl -n fm-prod describe hpa web-future-web
```

For a fixed three-replica fallback on a small disposable cluster (no autoscaling):

```bash
helm upgrade --install web charts/future-web -n fm-prod --create-namespace -f charts/future-web/values-prod.yaml --set autoscaling.enabled=false --wait --timeout 180s
```

## Values precedence

Lowest → highest: chart values.yaml, parent chart overrides (if a dependency), supplied -f files in left-to-right order, then --set/--set-string overrides. Use files for reviewable persistent settings; use --set for deliberate demonstrations. Lists are generally replaced, not appended. Avoid --reuse-values in this workshop so upgrades use explicit files.

```bash
helm template precedence charts/future-web -f charts/future-web/values-dev.yaml -f charts/future-web/values-test.yaml --set replicaCount=4 > build/precedence.yaml
```

Expected: four replicas, TEST CPU 200m and memory 256Mi. CLI override wins for replicas; the last file wins for requests. Use `helm get values web -n fm-dev --all` to inspect an installed release.
