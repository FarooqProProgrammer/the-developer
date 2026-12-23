---
id: NNNN
plan: ../plans/NNNN-<slug>.md
status: in-progress   # in-progress | done
---

# Tasks: <Feature name>

## Wave 1 (sequential foundation — shared contracts/types/migrations, if needed)

- [ ] **T1 — <short title>**
  - Files: `path/to/file`
  - Covers: AC1
  - Done when: <test passes / command runs / page shows X>
  - Depends on: —
  - Parallel: no (foundation)
  - Notes:

## Wave 2 (parallel — disjoint files)

- [ ] **T2 — <short title>**
  - Files: `path/to/module-a`
  - Covers: AC1
  - Done when: <test passes / command runs / page shows X>
  - Depends on: T1
  - Parallel: yes (Wave 2)
  - Notes:

- [ ] **T3 — <short title>**
  - Files: `path/to/module-b`
  - Covers: AC1
  - Done when: <test passes / command runs / page shows X>
  - Depends on: T1
  - Parallel: yes (Wave 2)
  - Notes:

## Wave 3 (sequential integration — shared routes, barrels, wiring, E2E)

- [ ] **T4 — <short title>**
  - Files: `path/to/index-or-routes`
  - Covers: AC1
  - Done when: <full integration / E2E check passes>
  - Depends on: T2, T3
  - Parallel: no (integration)
  - Notes:
