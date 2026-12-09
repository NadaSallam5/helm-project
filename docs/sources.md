# Sources and version rationale

Verified against official sources during authoring on 2026-12-03. Pins intentionally preserve a Helm 3 teaching workflow rather than silently adopting Helm 4.

- [Helm 3 compatibility table](https://helm.sh/docs/v3/topics/version_skew/): Helm 3.19.x supports Kubernetes 1.31–1.34.
- [Helm 3.19.0 release](https://github.com/helm/helm/releases/tag/v3.19.0) and [its Kubernetes 0.34.0 client dependencies](https://github.com/helm/helm/blob/v3.19.0/go.mod).
- [Official Helm installation](https://helm.sh/docs/v3/intro/install/).
- [Minikube 1.37.0 release](https://github.com/kubernetes/minikube/releases/tag/v1.37.0): adds Kubernetes 1.34.0 support and lists the pinned Linux binary checksums. Rechecked 2026-12-08.
- [Minikube Docker driver](https://minikube.sigs.k8s.io/docs/drivers/docker/), [start and profile options](https://minikube.sigs.k8s.io/docs/commands/start/), [image load](https://minikube.sigs.k8s.io/docs/commands/image/), [addons](https://minikube.sigs.k8s.io/docs/commands/addons/), and [profile deletion](https://minikube.sigs.k8s.io/docs/commands/delete/).
- [Kubernetes kubectl installation](https://kubernetes.io/docs/tasks/tools/install-kubectl-linux/).
- [Marp CLI 4.2.3 release](https://github.com/marp-team/marp-cli/releases/tag/v4.2.3) and [CLI usage](https://github.com/marp-team/marp-cli).
- [Helm values files](https://helm.sh/docs/v3/chart_template_guide/values_files/), [template functions](https://helm.sh/docs/v3/chart_template_guide/function_list/), [OCI registries](https://helm.sh/docs/v3/topics/registries/).
- [Kubernetes HPA](https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/): resource metrics need the metrics API, typically provided by metrics-server.
- [Argo CD Helm integration](https://argo-cd.readthedocs.io/en/stable/user-guide/helm/): Helm inflates templates; Argo CD owns lifecycle.

All diagrams are original SVGs authored for this repository. No company logo or external image/font is bundled. The placeholder may be replaced only with branding you have permission to use. Nginx tags are pinned for the exercise but registry tags can move; real deployments should verify image digests and scan artifacts. Offline chart checks are not a production security assessment.
