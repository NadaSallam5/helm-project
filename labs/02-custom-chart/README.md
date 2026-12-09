# Lab 02 — Plain YAML to a chart

## Inspect the baseline

```bash
kubectl create namespace fm-plain --dry-run=client -o yaml | kubectl apply -f -
kubectl apply -n fm-plain -f labs/02-custom-chart/plain/
kubectl -n fm-plain rollout status deployment/plain-web --timeout=180s
kubectl -n fm-plain get deploy,svc
```

Imagine copying both files into DEV, TEST and PROD directories. Which fields differ? Write down replicas, image and resources. Every later bug fix would need three edits.

## Build incrementally

Copy the student starter into build/my-chart. It begins as valid hardcoded YAML. Edit that copy; challenge solutions are withheld during the exercise.

```bash
mkdir -p build
cp -R challenges/starter build/my-chart
helm lint build/my-chart
helm template custom build/my-chart -n fm-custom
```

1. Explain Chart.yaml: chart `version` is package SemVer, `appVersion` is informational application version (quote it). Changing appVersion does not automatically change an image unless a template uses it.
2. Move hardcoded image and replicas into values.yaml. Use `{{ .Values.replicaCount }}` and `{{ .Values.image.repository }}:{{ .Values.image.tag }}`.
3. Replace fixed names and selectors with helpers using .Release.Name and .Chart.Name. Keep selectors stable across upgrades.
4. Inspect the complete reference chart side by side. Add optional templates one at a time; render after each step.

| Template feature | Example in charts/future-web |
|---|---|
| .Values | resource requests and image |
| .Release | unique names and instance labels |
| .Chart | chart name/version and appVersion fallback |
| include | reusable labels and names in _helpers.tpl |
| default | fallback when image.tag is empty |
| if | omit Ingress/HPA and fixed replicas |
| range | turn the env map into a list |
| toYaml + nindent | preserve nested resources and indentation |

```bash
helm lint charts/future-web --strict
helm template custom charts/future-web -n fm-custom > build/custom.yaml
helm template custom charts/future-web --set ingress.enabled=true > build/with-ingress.yaml
helm upgrade --install custom charts/future-web -n fm-custom --create-namespace --wait --timeout 180s
kubectl -n fm-custom port-forward svc/custom-future-web 8080:80
```

Expected baseline output: Deployment, Service and ConfigMap. No Ingress or HPA by default. The generated ConfigMap checksum rolls Pods when the page changes. The page values are HTML-escaped. Nginx uses its standard root-based image for simplicity; hardening (non-root image, read-only filesystem, policy) is a separate production review.

The optional Ingress only creates an API object. You must separately install a compatible controller, provide DNS/hosts mapping and handle TLS before routing traffic. Port-forward works without any controller.
