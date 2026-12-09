# Hints — open one at a time

1. Start with spec.replicas: {{ .Values.replicaCount }}. Render with --set replicaCount=2 and look at the output.
2. Image: "{{ .Values.image.repository }}:{{ .Values.image.tag }}". Requests: toYaml .Values.resources | nindent 12 under the container's resources key.
3. Name helper: printf "%s-%s" .Release.Name .Chart.Name. Use app.kubernetes.io/name and app.kubernetes.io/instance for both Pod labels and selectors. Include the same helper everywhere.
4. DEV/PROD files override only replicas and requests; defaults supply the image. Use -f explicitly for each install/upgrade.
5. Rollback is helm rollback challenge 1 -n fm-challenge. It creates a new history revision with old configuration. If names differ, inspect kubectl get svc instead of guessing.
6. HPA is stretch only. Fixed PROD replicaCount=3 is the required core behavior.
