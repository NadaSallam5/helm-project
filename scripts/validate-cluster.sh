#!/usr/bin/env bash
set -euo pipefail
ns="${1:-fm-challenge}"
release="${2:-challenge}"
[[ "$ns" == fm-* ]] || { echo 'Use an fm-* workshop namespace'; exit 1; }
kubectl -n "$ns" rollout status deployment -l "app.kubernetes.io/instance=$release" --timeout=180s
kubectl -n "$ns" get deploy,svc,pods -l "app.kubernetes.io/instance=$release"
helm -n "$ns" status "$release"
helm -n "$ns" history "$release"
echo 'Check history includes upgrade and rollback; then curl the port-forwarded service.'
