# Prerequisites

Before the session: basic Pods, Deployments, Services, namespaces and kubectl; a terminal; Git; Node.js 22.16.0/npm; Helm 3.19.0; kubectl 1.34.0; Minikube 1.37.0; and a running Docker-compatible Linux container engine. Allow roughly 4 CPUs and 6–8 GB RAM for the local setup (planning estimate). Preinstall and pull images before class.

Windows: install WSL2 with Ubuntu and a container engine with WSL integration, then run all lab commands in Ubuntu. Keep the repository in the WSL filesystem for speed. Confirm `docker info` works there. Existing Linux users use Bash directly. Native Windows users may build/view the deck with Node/npm, but should not paste Bash blocks into PowerShell.

## Pinned Linux AMD64 tool setup

Use a disposable training machine. These commands download tools into a local directory, not system paths. ARM64 users replace amd64 with arm64 in the download URLs and use the matching checksums. For Minikube 1.37.0 Linux ARM64, the official SHA256 is `32f95860fffbbc825be38d05888542f10d3d580fe4d138f4aad71339b8038fb1` (replace the AMD64 checksum below). Node installation is separate; use the official Node 22.16.0 release for your platform.

```bash
mkdir -p .tools
cd .tools
curl -fLO https://get.helm.sh/helm-v3.19.0-linux-amd64.tar.gz
curl -fLO https://get.helm.sh/helm-v3.19.0-linux-amd64.tar.gz.sha256sum
sha256sum -c helm-v3.19.0-linux-amd64.tar.gz.sha256sum
tar -xzf helm-v3.19.0-linux-amd64.tar.gz
cp linux-amd64/helm ./helm
curl -fL https://github.com/kubernetes/minikube/releases/download/v1.37.0/minikube-linux-amd64 -o minikube
echo "d5cf561c71171152ff67d799f041ac0f65c235c87a1e9fc02a6a17b8226214d0  minikube" | sha256sum -c -
curl -fL https://dl.k8s.io/release/v1.34.0/bin/linux/amd64/kubectl -o kubectl
curl -fL https://dl.k8s.io/release/v1.34.0/bin/linux/amd64/kubectl.sha256 -o kubectl.sha256
echo "$(cat kubectl.sha256)  kubectl" | sha256sum -c -
chmod +x helm minikube kubectl
cd ..
export PATH="$PWD/.tools:$PATH"
helm version --short
minikube version
kubectl version --client
node --version
npm ci
```

## Local cluster

Use the dedicated `future-makers` profile with the Docker driver inside WSL/Linux. It is separate from any existing default `minikube` profile. Run the tool setup above first so `.tools/minikube` takes precedence over an older system installation. Confirm version 1.37.0 before starting. This pins Kubernetes 1.34.0 to match the existing Helm compatibility target. The start command allocates 4 CPUs and 4096 MiB to this profile; the host needs additional memory for other tools.

```bash
docker info
minikube start -p future-makers --driver=docker --kubernetes-version=v1.34.0 --cpus=4 --memory=4096 --wait=all --wait-timeout=180s
kubectl config use-context future-makers
minikube status -p future-makers
kubectl cluster-info
kubectl get nodes
docker pull nginx:1.28.0-alpine
minikube image load nginx:1.28.0-alpine -p future-makers
node scripts/validate.cjs
```

An existing **disposable** Kubernetes 1.31–1.34 cluster also works with Helm 3.19.0. Use a matching kubectl minor version. Check the context and permissions before any install:

```bash
kubectl config current-context
kubectl auth can-i create deployments -n fm-demo
```

Learners need permissions for namespaces and namespaced Deployment, Service, ConfigMap and optional Ingress/HPA resources. Helm 3 normally stores release records in Kubernetes Secrets; RBAC must permit those even though this workshop supplies no application secrets. For shared clusters, have an administrator precreate one fm-* namespace per learner; replace all namespace names consistently.

## Offline preparation

Start the Minikube profile once while online and load Nginx before class so its base image, Kubernetes binaries and container images are cached. Keep node_modules and tool binaries available locally. You can pause the workshop between rehearsals with `minikube stop -p future-makers`, then rerun the same start command. Do not delete the profile before an offline session; recreating it may require downloads. The downloadable repo intentionally does not redistribute tool binaries or node_modules. The deck HTML itself is self-contained. The chart repository server uses only Node core modules. If the repository server is unavailable, install directly from docs/chart-repository/future-web-0.1.0.tgz.
