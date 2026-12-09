# Troubleshooting

If the installed Minikube is older than the workshop pin, follow docs/prerequisites.md and put the local `.tools` directory first on PATH. Keep the Kubernetes 1.34.0 workshop in the dedicated `future-makers` profile rather than trying to reuse or upgrade a different existing profile.

| Symptom | Inspect | Likely next action |
|---|---|---|
| Cannot reach cluster | kubectl config current-context; minikube status -p future-makers | Start the Docker engine, start the future-makers profile, then use kubectl context future-makers |
| Repository connection refused | Terminal running node scripts/serve-repo.cjs | Start it, use port 8879, or install bundled tgz |
| YAML parse error | helm template debug charts/future-web --debug | Inspect indentation; use nindent for nested maps |
| Unknown value effect | helm get values RELEASE -n NAMESPACE --all | Confirm file order, key spelling and namespace |
| Pending Pods | kubectl -n NAMESPACE describe pod POD | Check CPU/memory capacity and events |
| ImagePullBackOff | kubectl -n NAMESPACE describe pod POD | Check tag/network; load Nginx with minikube image load nginx:1.28.0-alpine -p future-makers |
| CrashLoopBackOff | kubectl -n NAMESPACE logs POD --previous | Read actual error before changing values |
| Service has no response | kubectl -n NAMESPACE get endpointslices | Match Service selector to Pod labels |
| Upgrade timeout | helm status RELEASE -n NAMESPACE; kubectl -n NAMESPACE get events --sort-by=.lastTimestamp | Inspect readiness and image; correct cause or rollback |
| HPA unknown CPU | kubectl top pods -n NAMESPACE; kubectl -n NAMESPACE describe hpa | Install/configure metrics-server; ensure CPU requests |
| Ingress gives no traffic | kubectl get ingressclass; kubectl -n NAMESPACE describe ingress | A controller and DNS/TLS are separate dependencies |
| Port 8080 occupied | Port-forward terminal error | Use 8081:80 and visit localhost:8081 |
| Release not found | helm list -A | Correct namespace and release name |
| Rollback fails | helm history RELEASE -n NAMESPACE | Pick an existing revision; fix current cluster constraints |

Uppercase RELEASE/NAMESPACE/POD above are diagnostic placeholders, not commands to copy verbatim. Ready-to-copy lab commands use actual workshop names. Do not solve errors by granting cluster-admin or deleting shared resources. A Helm rollback does not reverse external database migrations or restore data; a successful command is not proof that the application is healthy.
