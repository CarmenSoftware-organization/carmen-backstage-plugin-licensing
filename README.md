# carmen-backstage-plugin-licensing

Licensing plugin for [Carmen Blue Backstage](https://github.com/CarmenSoftware-organization/carmen-backstage).

Works like a WordPress plugin: the Backstage host mounts this repo as a git submodule and
registers `plugin.ts` in `src/plugins/registry.ts`.

## Install in the host

```bash
git submodule add https://github.com/CarmenSoftware-organization/carmen-backstage-plugin-licensing.git src/plugins/licensing
```

The mount path must be exactly `src/plugins/licensing`: the plugin imports core
(`components/`, `hooks/`, `utils/`, `services/`, `shared/`, `i18n`) by relative path from there.

Then add `import plugin from './licensing/plugin';` to `INSTALLED_PLUGINS` in `src/plugins/registry.ts`.

## Routes

- `/licenses`
- `/licenses/:clusterId`
- `/licenses/subscriptions/new`
- `/licenses/subscriptions/:id/edit`
- `/licenses/seats/new`
- `/licenses/seats/:id/edit`
- `/licenses/bu-quota/new`
- `/licenses/bu-quota/:id/edit`
- `/licenses/interface/new`
- `/licenses/interface/:id/edit`
- `/licenses/storage/new`
- `/licenses/storage/:id/edit`
- `/storage-usage`
- `/license-features`
- `/license-modules`
- `/license-modules/new`
- `/license-modules/:id/edit`
- `/license-intakes`
- `/license-intakes/:id`
- `/subscriptions/:id/edit`
- `/license-feature-groups/*`

## Feature flags

`licenses`, `license_feature_groups`, `license_features`, `license_intakes`, `license_ai_credit`, `license_storage_quota` — switch at `/backstage/features` (`active` / `inactive` / `hide`).

## Develop

This repo does not build or test on its own. Work inside the host's submodule folder and run
`bun run typecheck`, `bun run lint` and `bun run test` from the host root. Commit and push here
first, then commit the new submodule pointer in the host.

Rules for plugins: see `src/plugins/README.md` in the host.
