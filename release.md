# Release Guide

This repository uses GitHub Actions to publish the package to npm via the workflow:

- [.github/workflows/npm-publish.yml](.github/workflows/npm-publish.yml)

## 1) Prerequisites

1. You have publish rights on npm.
2. The package has a trusted publisher for this workflow (npmjs.com → package → `Settings` → `Trusted Publisher`: GitHub Actions, `tanishraj` / `ui-kit`, workflow `npm-publish.yml`, no environment, **Allow npm publish** ticked). The workflow authenticates through GitHub OIDC, so no `NPM_TOKEN` secret is needed. Without "Allow npm publish" the publish fails with `E404`.
3. Your branch is clean and committed for the release.
4. The package name in `package.json` is correct.

## 2) Code changes required for release

- Ensure `CHANGELOG.md` includes the release notes and migration impact.
- Ensure component and style updates are merged to the release branch.
- Confirm release validation passes locally before tagging.

## 3) Local quality checks

Run before tagging:

```sh
npm run release:check
```

Optional:

```sh
npm run test:coverage -- --run
```

Note:

- `vite build` may show `Unknown at rule: @theme` / `@utility` warnings from Tailwind CSS v4.
- These are non-blocking in the current toolchain.

## 4) Version and tag flow

1. Bump version:

```sh
npm version patch   # or minor / major
```

2. Update `CHANGELOG.md` with release notes.

3. Push commit and tags:

```sh
git push
git push --tags
```

4. Publish a GitHub Release for the tag, targeting `develop`. Publishing the release triggers the workflow; pushing a tag alone does not.
5. Tag examples:
   - `v1.3.0` → publishes with dist-tag `latest`
   - `v1.3.0-beta.0` → publishes with dist-tag `next`

## 5) Manual publish (if needed)

- Go to **Actions → Publish to npm → Run workflow**.
- Set `distTag` to `latest`, `next`, `beta`, `canary`, etc.
- The workflow still re-runs quality checks before publish.

## 6) Post-release checks

- Confirm workflow completed successfully.
- Verify package:

```sh
npm view @tanishraj/ui-kit version
```

- Install a fresh test install:

```sh
npm install @tanishraj/ui-kit@latest
```

## 7) Rollback guidance

- If needed, publish a corrective tag (usually `patch` + `v*` tag).
- For problematic versions, ask npm to deprecate quickly and publish a fix:

```sh
npm deprecate @tanishraj/ui-kit@<bad-version> "Deprecated due to issue"
```

Use this only for urgent issues.

## 8) Current workflow summary

The publish workflow enforces:

- `npm run lint`
- `npm run type-check`
- `npm run test -- --run`
- `npm run build`
- `npm publish --tag <computed-tag>`
