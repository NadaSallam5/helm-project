# Expected outputs and acceptance checklist

These are expected patterns, not captured cluster output. Pod names, timestamps and chart ages vary.

- [ ] Lint exits zero for both DEV and PROD.
- [ ] DEV render: Deployment replicas 1, CPU 100m, memory 128Mi.
- [ ] PROD render: Deployment replicas 3, CPU 500m, memory 512Mi; no HPA in core solution.
- [ ] Image is nginx:1.28.0-alpine and configurable with values.
- [ ] Rendering release one and release two produces different object names and instance selectors.
- [ ] Service selectors match the Pod labels and targetPort resolves to the http container port.
- [ ] Install creates challenge-learner-web Deployment/Service in fm-challenge.
- [ ] kubectl rollout status reports successful rollout; curl returns the Nginx welcome HTML.
- [ ] Upgrade gives 2 desired/ready replicas after rollout.
- [ ] History: revision 1 superseded, revision 2 superseded, revision 3 deployed after rollback.
- [ ] Rollback restores 1 replica and a working page.
- [ ] Written reflection separates lint/render evidence from runtime evidence.

Run node scripts/validate-student.cjs build/student-chart for automated offline checks. Runtime checks remain separate; check page response after rollback as well as before.
