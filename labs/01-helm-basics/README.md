# Lab 01 — Use an existing chart

Run from the repository root. Start the local chart repository in a separate terminal:

```bash
node scripts/serve-repo.cjs
```

This is a real Helm HTTP repository with a pinned bundled chart, not a mock of Helm. The chart archive is independent of any later edits to charts/future-web.

```bash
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

Visit http://localhost:8080 or run `curl http://localhost:8080` in another terminal. Stop port-forward with Ctrl+C before continuing.

```bash
helm upgrade demo future-makers/future-web --version 0.1.0 -n fm-demo --set replicaCount=2 --set-string page.title='Upgraded release' --wait --timeout 180s
helm history demo -n fm-demo
helm get values demo -n fm-demo --all
kubectl -n fm-demo get deployment demo-future-web
helm rollback demo 1 -n fm-demo --wait --timeout 180s
helm history demo -n fm-demo
kubectl -n fm-demo get deployment demo-future-web
helm uninstall demo -n fm-demo
helm list -n fm-demo
```

Expected: install revision 1 has one replica; upgrade revision 2 has two; rollback creates revision 3 with revision 1's configuration and one replica. Uninstall removes this release's resources; its namespace remains. Names, Pod hashes and timestamps vary.

If the HTTP repository is unavailable, the install/upgrade chart argument can be `./docs/chart-repository/future-web-0.1.0.tgz` (omit --version). Repo discovery requires the local server, but the lifecycle does not.
