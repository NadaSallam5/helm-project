# Lab 04 — Packaging, CI and GitOps

This lab is local and requires no Git hosting account or Argo CD installation. The optional Application manifest is a configured-environment extension, not a prerequisite.

## Package and inspect

```bash
mkdir -p build
node scripts/validate.cjs
helm package charts/future-web -d build
helm show chart build/future-web-0.1.0.tgz
helm repo index build --url http://127.0.0.1:8879
```

The bundled repository under docs/chart-repository was built the same way. Regenerate it after intentional chart changes:

```bash
helm package charts/future-web -d docs/chart-repository
helm repo index docs/chart-repository --url http://127.0.0.1:8879
```

Traditional chart repositories host index.yaml and chart archives over HTTP(S). OCI registries store versioned chart artifacts without index.yaml. Helm's OCI support does not need a plugin. Optional local OCI exercise (Docker must be running):

```bash
docker run -d --name fm-registry -p 127.0.0.1:5000:5000 registry:2.8.3
helm push build/future-web-0.1.0.tgz oci://localhost:5000/workshops --plain-http
helm pull oci://localhost:5000/workshops/future-web --version 0.1.0 --plain-http --destination build
docker rm -f fm-registry
```

Real registries should use TLS, authentication and immutable versions/digests. Use `helm registry login` interactively; never commit registry credentials. The local HTTP example is confined to loopback on a training machine.

## Local GitOps simulation

Create an isolated Git sandbox; this never publishes anything. Render a changed desired state, then revert it:

```bash
mkdir -p build/gitops-demo
cp charts/future-web/values-dev.yaml build/gitops-demo/values.yaml
git -C build/gitops-demo init
git -C build/gitops-demo -c user.name=Workshop -c user.email=workshop@example.invalid add values.yaml
git -C build/gitops-demo -c user.name=Workshop -c user.email=workshop@example.invalid commit -m 'Record DEV desired state'
sed -i 's/replicaCount: 1/replicaCount: 2/' build/gitops-demo/values.yaml
git -C build/gitops-demo add values.yaml
git -C build/gitops-demo -c user.name=Workshop -c user.email=workshop@example.invalid commit -m 'Scale DEV'
helm template gitops charts/future-web -f build/gitops-demo/values.yaml > build/gitops-before-revert.yaml
git -C build/gitops-demo -c user.name=Workshop -c user.email=workshop@example.invalid revert --no-edit HEAD
helm template gitops charts/future-web -f build/gitops-demo/values.yaml > build/gitops-after-revert.yaml
diff -u build/gitops-before-revert.yaml build/gitops-after-revert.yaml || test $? -eq 1
```

Expected: replicas returns from 2 to 1 in desired state. No controller or cluster mutation occurs here. In a real workflow a reviewed Git revert is reconciled by Argo CD. Revert the application/configuration commit, not an unrelated commit.

**Argo CD renders Helm templates and manages the application lifecycle itself. It does not create/manage Helm releases.** Helm CLI history/rollback is for Helm-managed releases; it is not Argo CD's rollback mechanism. Manual cluster changes can be overwritten by reconciliation. Choose one owner per resource.

## Optional existing Argo CD environment

Requires an installed, secured Argo CD, its CRDs, a Git remote containing this repository, and access approved by its owner. Do not deploy the same release/resources with Helm CLI and Argo CD. Use fm-gitops separately. Generate the Application using real inputs (no fake repository URL):

```bash
read -r -p 'Git repository HTTPS URL: ' GITOPS_REPO_URL
read -r -p 'Reviewed immutable Git commit SHA: ' GITOPS_REVISION
export GITOPS_REPO_URL GITOPS_REVISION
node scripts/argo-application.cjs > build/application.yaml
kubectl apply -f build/application.yaml
kubectl -n argocd get application future-makers-web
```

Auto-sync is intentionally absent. Review the diff and sync through your existing Argo CD UI. No installation of Argo CD or credentials is hidden in these commands. For rollback, revert the desired-state change, review and commit it, then update the pinned revision to the revert commit and sync.

## Production discussion

CI sequence: lint → render every environment → parse/validate structure → Kubernetes API/schema validation → policy/security review → package → publish immutable artifact → reviewed promotion. The supplied CI executes lint, render assertions, deck and packaging. It does not pretend to run API validation or deployment.

Never put passwords/tokens in values files, Git, --set arguments or slide screenshots. Base64 is not encryption. Rendered manifests and Helm release records can contain sensitive material. Use an approved external secret manager plus External Secrets, or an encrypted Git workflow such as SOPS with reviewed key management. This repo deliberately creates no application Secret. Add RBAC, image scanning, resource budgets, network policies, backups, observability and controlled promotion before real production adoption.
