deck:
	npm run deck
validate:
	node scripts/validate.cjs
package:
	mkdir -p build
	helm package charts/future-web -d build
repo:
	node scripts/serve-repo.cjs
