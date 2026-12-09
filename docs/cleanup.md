# Cleanup

Stop all port-forward and local repository terminals with Ctrl+C. Only remove the disposable workshop resources you created:

```bash
helm uninstall demo -n fm-demo --ignore-not-found
helm uninstall custom -n fm-custom --ignore-not-found
helm uninstall web -n fm-dev --ignore-not-found
helm uninstall web -n fm-test --ignore-not-found
helm uninstall web -n fm-prod --ignore-not-found
helm uninstall challenge -n fm-challenge --ignore-not-found
kubectl delete namespace fm-demo fm-plain fm-custom fm-dev fm-test fm-prod fm-challenge fm-check --ignore-not-found
helm repo remove future-makers
```

If you used Argo CD, remove/disable its Application through your normal reviewed process before deleting fm-gitops, or the controller may recreate resources. A non-cascading deletion can leave workloads behind. Verify the chosen deletion behavior in your Argo CD installation.

For a temporary pause, keep the workshop profile and cached resources:

```bash
minikube stop -p future-makers
```

If you have finished with the dedicated workshop profile, delete that profile instead (do not use `--all` or `--purge`; other Minikube profiles should remain untouched):

```bash
minikube delete -p future-makers
```

Deleting a namespace removes everything in it; never substitute a shared namespace. Removing a Helm release does not remove its namespace.
