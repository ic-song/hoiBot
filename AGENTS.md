# AGENTS.md

This document defines the working rules for AI agents operating in the `hoiBot` repository.
Project explanations for human operators/developers are managed in `README.md`.

---

# 1) Project Overview

- This repository is a game operation script project running in an Android MessengerBot JavaScript environment.
- Core entry files:
  - `main.js`: command handling and core game logic
  - `Info.js`: query/helper features
  - `data/`: game operation data snapshots (JSON/TXT)
  - `tools/`: local helper scripts for development/operation workflows
  - `.codex/skills/`: deployment mirrors synchronized from the private `AGENT-HUB` canonical skill registry
  - `.codex/skill-drafts-ko/`: Korean review drafts for hoiBot Codex skills, not auto-loaded skill sources
  - `COMMAND_INDEX.md`: AI-oriented command navigation index for exploration, helper discovery, and save-flow tracing
  - `COMMAND_REGISTRY.md`: human-facing command source, unused, removal, and note checklist
  - `ERROR_FIX_LOG.md`: runtime error investigation records for future bug-fix reference

---

# 2) Runtime Environment

## Legacy-Only Project Scope

- This `hoiBot` project handles only the legacy Android MessengerBot/Rhino bot. The default runtime contract is the existing seven-argument `response(...)` callback below.
- If the user requests non-legacy work here, decline that work in this project and explain that it belongs in a separate project. Do not start web portal, Iris/redroid runtime, API2 migration, or modernization implementation/UAT from this chat.
- Modernization, Iris/redroid, web portal, migration WBS and coordination work belong to the separate `https://github.com/ic-song/hoi_world` repository. Do not resume those procedures from historical hoiBot branches or checkpoints.
- Shared command-navigation or persistence skills may describe DB/migration work for other registered repositories. Apply only their legacy command/save-flow guidance here; this repository does not use modernization slices, Gates or Leases.
- Verify the current legacy callback and APIs before changing behavior. Optional extended arguments must not become mandatory unless the operating MessengerBot environment is verified to provide them and the user explicitly requires them.

## Runtime

- Android MessengerBot Rhino JavaScript engine

## Main Callback

```js
response(room, msg, sender, isGroupChat, replier, imageDB, packageName)
```

## Common APIs

- `Api.replyRoom`
- `FileStream`
- `Device`
- `android.os.*`
- `java.io.*`

## Data Paths

### Production Data

```text
/sdcard/호이랜드/
```

### DEV/Test Data

```text
/sdcard/호이랜드_dev/
```

---

# 3) Rhino JS Environment Notes

- This is NOT a modern Node.js/browser JavaScript environment.
- Rhino JS behavior may differ from standard Node.js/browser JavaScript behavior.

## Forbidden Features

- ESM `import/export`
- `fs/promises`
- npm package install assumptions
- `fetch`-dependent runtime logic
- terminal/shell-based runtime assumptions
- worker threads
- modern ECMAScript-only syntax
- browser/React/Web API assumptions

---

# 4) Global Rules

- Preserve existing behavior whenever possible.
- Prefer minimal modifications over structural rewrites.
- NEVER modify unrelated files.
- ALWAYS preserve UTF-8 encoding.
- NEVER revert user changes unless explicitly requested.
- NEVER commit sensitive information (tokens, private operational data, personal information).
- When modifying save logic, verify:
  - `saveJsonFile`
  - `loadJsonFile`
  - DEV/PROD path flow
- Do not hide or normalize `loadJsonFile` failures. If a JSON file is missing, invalid, or cannot be parsed, let the existing load/error flow fail naturally unless the user explicitly requests recovery behavior.
- Avoid `loadJsonFile` / `saveJsonFile` calls inside helper functions. Load and save in the command/entry flow, then pass already-loaded data into helpers so repeated helper calls do not cause repeated file IO.
- NEVER perform full-file regex replacement or large-scale refactoring on `main.js` unless explicitly requested.
- Structural cleanup must be gradual. Do not reorganize all of `main.js` in one task unless the user explicitly requests a full-file migration.
- Keep the preferred high-level order as global configuration and required bootstrap values first, then `response(...)`, then helper sections grouped by domain.
- Use `GLOBAL_CONFIG` as the preferred top-level object for operational constants above `response(...)` when the values include mixed configuration types.
- Structure `GLOBAL_CONFIG` by feature/domain first, for example `GLOBAL_CONFIG.titleGift`, `GLOBAL_CONFIG.happyFoundation`, and `GLOBAL_CONFIG.guildTerritory`.
- For large domains, group nested values by role inside the domain, for example `GLOBAL_CONFIG.guildTerritory.limits`, `GLOBAL_CONFIG.guildTerritory.timers`, `GLOBAL_CONFIG.guildTerritory.rates`, `GLOBAL_CONFIG.guildTerritory.rewards`, and `GLOBAL_CONFIG.guildTerritory.items`.
- Do not add duplicate alias constants for values already in `GLOBAL_CONFIG` unless a runtime compatibility issue requires it.
- Do not introduce broad ambiguous containers such as `GLOBAL_VALUE` when a clearer `GLOBAL_CONFIG` section name can express the role.
- New operational constants should be added to centralized global objects instead of scattering raw numbers or repeated strings.
- Promote existing hard-coded values to global objects only when the touched logic already needs modification; avoid broad mechanical sweeps for unrelated constants.
- Keep feature changes and pure structure cleanup in separate commits when practical.
- Preserve user-facing UI formatting:
  - original wording and sentence endings
  - line breaks
  - emojis
  - `allsee` formatting
- When creating or modifying slash commands, avoid broad prefix guards for execution commands.
- Commands with no arguments must use exact equality such as `msg === "/명령어"`.
- Commands with numeric arguments must use full-pattern guards such as `msg === "/명령어" || /^\/명령어\s+\d+$/.test(msg)` or `/^\/명령어\s+\d+$/.test(msg)` when the argument is required.
- Inputs with extra guide text after valid arguments, such as `/명령어 1 해봐`, must not execute command logic unless that command explicitly accepts free-form text.
- When adding a new helper/function, add a brief one-line purpose comment directly above it, for example `// 현재 날짜 문자열 반환 함수`.
- When a function declares several derived or summary variables, add short inline comments beside the non-obvious variables explaining what each value calculates, for example `var towerAttempts = ...; // 시련탑 도전 횟수 계산`.

## User-Facing Copy: No Unapproved Wording

- Treat wording and output examples explicitly supplied by the user or selected planning document as a literal contract for game screens, command replies, help, and announcements. Preserve text, sentence endings, punctuation, order, line breaks, emojis, and the actual `allsee` position. Do not summarize, polish, rephrase, or add explanations on the agent's own initiative.
- Substitute only values required by the specification, such as nicknames, counts, scores, rewards, and round names. Calculate values using the confirmed formula when an example's numbers are wrong; preserve the surrounding wording. Internal implementation freedom does not grant freedom to write UI copy.
- Do not turn every business or recovery rule into a visible explanation. Do not add unrequested restart, duplicate-processing, storage, account-ID, implementation, restriction, or operational guidance to game output merely because it describes the implementation correctly. Keep internal explanations in code comments or development reports.
- When a necessary state has no specified wording, reuse an applicable existing user-approved message. If no approved message applies, prepare the minimum proposed wording separately for review; do not expose it in production until the user confirms it or explicitly delegates copywriting. This restriction concerns new public wording, not ordinary internal implementation choices.
- Before reflecting a copy change, compare the actual generated messages with the applicable source examples, including formatting and dynamic values. Check that no unapproved line or duplicate announcement was added. A helper's presence or a passing syntax check is not proof that the output matches.
- Report proposed new wording separately from exact source wording. Never describe agent-written copy as if it came from the planning document. Commit/PR descriptions and required developer notes remain subject to their own rules and do not authorize adding the same explanations to game screens.

## Temporary Verification Artifacts

- Keep required testing and validation; cleaning artifacts does not replace verification.
- Create task-specific test scripts, synthetic fixtures, benchmark results, and validation reports in a task-owned temporary directory outside the repository, such as `%TEMP%/hoiBot/<task-key>/`.
- After verification is complete, delete the task's temporary verification artifacts before committing or reporting completion. Do not accumulate or commit them in `tools/` or elsewhere in the repository.
- Keep only a concise summary of the verification commands, results, and limitations in the task report or necessary recovery checkpoint. Historical validation references in documentation are not evidence that the current source passes.
- If work is interrupted or validation fails, retain only the temporary artifacts needed to resume that task and delete them when the task is completed. Never delete another task's files or user-owned data.
- Retain permanent test code or generated validation files only when the user explicitly requests it. Preserve reusable operational tools and their built-in checks.

## Notion READY/HOTFIX Development Workflow

- Treat a Notion planning document as the source of product intent, user-visible behavior, and operational policy, not as implementation authority.
- Explicit UI wording and output examples are governed by the **User-Facing Copy: No Unapproved Wording** contract above; they are not optional implementation suggestions.
- Use explicit business formulas, probabilities, reward tables, limits, schedules, command behavior, UI intent, and exception policy as planning evidence. When a worked UI example conflicts with one unambiguous formula, follow the formula and calculate the displayed value correctly in code; update the planning example only when the user explicitly requests a Notion body edit.
- Treat variable names, helper names, JSON shapes, storage paths, locking primitives, save order, and code structure written in the initial Notion document as non-binding implementation suggestions unless the user explicitly confirms a specific detail as a requirement. Remove those suggestions from the planning content during planning review.
- Derive implementation names, data structures, persistence locations, transaction boundaries, rollback behavior, and Rhino-compatible syntax from the verified current code and repository rules. Reuse current helpers and save flows where possible.
- Do not block development merely because an initial Notion implementation suggestion does not match the repository. For implementation-detail mismatches, block only when product intent is materially ambiguous, such as conflicting formulas, unresolved reward eligibility, user-visible policy, or operational behavior that would change the result. New public wording still follows the copy contract above.
- When the current code establishes a safe precedent for a missing implementation detail, follow that precedent instead of asking the planner to design internal code.
- When the user says "노션 확인", "노션 확인(핫픽스, ready)", or asks to check Notion HOTFIX/READY without explicitly requesting implementation, treat it as a request to count and list development-needed items in the Notion planning DB where `상태 = 🔥 HOTFIX` or `상태 = 🛠 READY`.
- For Notion status checks, report counts by status and list matching page titles/links only after verifying the page properties; do not treat title text such as `(READY / date)` as the status source of truth.
- Treat `운영 반영예정일` as a text planning field. If it is omitted, empty, or whitespace-only, interpret it as `즉시 반영 필요` for prioritization and reporting only; leave the Notion property blank and preserve any explicit planned date or text entered by the user.
- Keep `운영 반영예정일` separate from `운영반영일` and `운영반영버전`: the first is a planned schedule/urgency value, the second is the actual `feature/prod` reflection date, and the third is the verified bot version reflected to production.
- When the user says "노션확인 후 개발", treat it as a request to check Notion READY items from the Notion planning DB first and then develop according to the selected Notion document.
- When the user says "노션 핫픽스 수정", "핫픽스", or otherwise asks to implement a Notion hotfix, treat it as a request to check Notion HOTFIX items from the Notion planning DB first and then develop according to the selected Notion document.
- The required order is:
  1. Check the current git branch and working tree status.
  2. Prepare the correct hoiBot task branch according to the branch workflow rules.
  3. Fetch the Notion planning DB/data source and confirm its schema.
  4. Identify target items by the DB status property only: `상태 = 🛠 READY` for READY work or `상태 = 🔥 HOTFIX` for hotfix work; do not use `섹션 = READY`, `섹션 = HOTFIX`, title text, board grouping labels, or broad workspace search as the source of truth.
  5. Fetch and read the selected READY/HOTFIX document.
  6. Summarize the requirements, acceptance criteria, constraints, and uncertain areas.
  7. Re-verify the relevant current code, commands, helpers, data flow, and save flow before editing.
  8. Implement the requested change with minimal scope.
  9. Validate according to the touched files and runtime constraints.
  10. Update `COMMAND_INDEX.md`, `COMMAND_REGISTRY.md`, changelog/version files, or other docs only when the rules require synchronization.
  11. Report the Notion document checked, changed files, validation result, and remaining risks. Leave the planning document body unchanged unless the user explicitly requests a Notion body edit.
- Prefer DB/data-source querying by the exact `상태` property. If DB querying is unavailable, report the tool limitation and use the narrowest available DB-scoped fallback: search only within the confirmed data source, fetch each candidate page, and verify the page properties contain the exact target status before treating it as a READY/HOTFIX item.
- Never conclude that no HOTFIX exists from a text search for `HOTFIX` alone. A page can be grouped under `🔥 HOTFIX` by its status property even when the title/body does not contain the word `HOTFIX`.
- If the user provides a screenshot or visible board card title, search that exact title within the confirmed data source, fetch the matching page, and verify its `상태` property.
- If multiple READY/HOTFIX items are found and the user did not specify one, list the candidates and ask which item to implement first before editing.
- If the Notion document conflicts with the current code, trust the current code for implementation details and report the mismatch.
- Do not change runtime behavior while only checking Notion unless the user explicitly asked to proceed with development.
- After a Notion READY/HOTFIX development item has been implemented, validated, pushed on the source branch, reflected into `feature/prod`, and verified on `origin/feature/prod`, do not add, append, or rewrite the page body for production synchronization. Preserve the existing body unless the user explicitly requests a Notion body edit.
- After verified production reflection, update the corresponding Notion item status from READY/HOTFIX to DEV, set `운영반영일` to the production-reflection date in Korea Standard Time (`Asia/Seoul`), and set `운영반영버전` to `ver_<HoiBotVersion>` from the verified production commit.
- Treat the `상태`, `운영반영일`, and `운영반영버전` updates as one completion workflow and verify all three properties. If any update fails, report the partial failure and retry or leave a clear follow-up instead of reporting the Notion update as complete.
- Do not change the Notion item from READY/HOTFIX to DEV or populate/change `운영반영일` or `운영반영버전` before remote production reflection is verified.
- For a production-facing code or data change that did not originate from a Notion item, search the confirmed planning data source for the exact feature or command before production reflection and reuse an existing matching page when one exists; do not create duplicates.
- During production reflection, never create a new Notion page, knowledge entry, implementation record, or placeholder solely to document the reflected change unless the user explicitly requests that separate documentation work.
- If no matching Notion page exists, skip Notion synchronization. Do not create or save a `대응 문서 없음` record or any equivalent absence marker.
- Documentation-only, workflow-only, test-only, and internal agent-rule changes do not require a new Notion planning record unless the user explicitly requests one.

## Central Codex Skill Registry

- The private `https://github.com/ic-song/AGENT-HUB.git` repository is the canonical source for user-authored hoiBot Codex skills.
- Edit hoiBot skills only under `AGENT-HUB/skills/projects/hoibot/`. Do not make the first or only skill edit in this repository's `.codex/skills/` mirror or in `%USERPROFILE%/.codex/skills`.
- Keep every hoiBot skill registered under the hoiBot entry in `AGENT-HUB/projects.json`.
- Validate and push `AGENT-HUB/main` before synchronizing a project mirror.
- Refresh this repository's `.codex/skills/` only with `AGENT-HUB/scripts/sync-skills.ps1 -ProjectPath <hoiBot-path> -Force`, then commit the generated mirror on `feature/workflow` and reflect the validated commit into `feature/prod`.
- Installed personal skill folders must be junctions to their canonical `AGENT-HUB` folders. Use `link-skills.ps1 -MigrateExisting` for first-time conversion so existing directories are retained in the timestamped backup path.
- Resolve the actual local AGENT-HUB checkout before using registry paths; the repository name does not require renaming an existing local directory. Use the common `skills/common/gemini-a2a` source through its personal junction and user-global MCP entry; never copy it into this project. Reuse existing authentication and check connection state before login or configuration changes.
- Treat `.codex/skill-drafts-ko/` as human review drafts only; they are not canonical skill sources.
- A skill change is complete only when the canonical repository is pushed, the project mirror has no drift, the personal junction target is correct, and required validation passes.
- If the canonical repository is unavailable or dirty with unrelated work, do not bypass it by editing a mirror. Report the blocker.

## Branch Workflow

- Codex runs only on the development PC. It MUST NOT connect to, control, upload files to, or request compilation from the production LDPlayer or MessengerBot runtime.
- In Codex work, `운영반영`, `prod 반영`, and equivalent requests mean pushing the validated source branch, reflecting the validated commit into `feature/prod`, pushing `feature/prod`, and verifying `origin/feature/prod`. They do not include direct runtime upload or compilation.
- Production runtime upload, compilation, restart, and reload are performed outside Codex by the operator. When runtime output differs from verified `origin/feature/prod`, report the Git/runtime version discrepancy without attempting direct access to the production environment.
- `feature/prod` is the operational base branch for production-facing code.
- `feature/hoi` is the primary hoi-managed task branch used by `tools/` upload and `feature/prod` direct-merge scripts.
- `feature/workflow` is the branch for documentation, agent strategy, branch strategy, and `tools/` workflow changes.
- Validated changes made on `feature/workflow` should be reflected into `feature/prod` by default after the workflow branch is pushed, unless the user explicitly says not to reflect them.
- `feature/bugFix` is a short-lived branch for one bug-fix cycle: root-cause analysis, minimal fix, regression validation, source-branch push, and production reflection.
- Bug fixes should be performed on a freshly created `feature/bugFix` from the latest `feature/prod` unless the user explicitly requests another exact branch.
- After the validated bug-fix commit is pushed and reflected into `feature/prod`, delete local and remote `feature/bugFix` by default so the next bug fix starts from a clean branch.
- If `feature/bugFix` already exists when starting a new bug fix, verify that its previous work is reflected into `feature/prod`; then delete/recreate it from the latest `feature/prod` unless the user asks to preserve it.
- If both `feature/bugFix` and `feature/bugfix` exist, verify and use the exact branch casing requested by the user.
- Agents MUST follow the role of each existing branch.
- If no existing branch role fits the task, create a new broad content branch such as `feature/<content-name>`.
- Create task branches from `feature/prod`, not directly from `main`.
- Local `feature/prod` is the active operational baseline for production-facing and bug-fix work.
- Do not create task commits directly on `feature/prod`, even when the current checkout is already `feature/prod`.
- Do not push direct local edits to `feature/prod`; the same commit must first exist on a pushed source branch such as `feature/hoi`, `feature/bugFix`, `feature/workflow`, or another task branch.
- If a follow-up fix is needed after work was already reflected into `feature/prod`, apply the fix on the original task branch or a new task branch first, push that branch, then reflect the validated commit into `feature/prod`.
- Before starting work on a specific branch, update local `feature/prod` from `origin/feature/prod` first, then bring that local `feature/prod` into the target branch.
- Do not use `origin/main` as the freshness baseline for production-facing or bug-fix work; `main` is only a stable/reference branch.
- Do not proactively synchronize `feature/prod` into `main`; after operational stabilization, wait for the user to request a PR from `feature/prod` to `main`.
- Open PRs back into `feature/prod` for operational changes.
- When the user says "prod까지 올려줘" or "운영반영해줘", treat it as a request to push the current task branch and then reflect the validated work into `feature/prod`.
- For production-facing code/data/bug-fix changes, add a new top entry to `data/hoiBotChangeLog.json` before production reflection.
- For legacy script changes, run `powershell.exe -NoProfile -ExecutionPolicy Bypass -File tools/check_rhino_compat.ps1` on the development PC before production reflection. If the merge changes the checked scripts, rerun it on the merge result before pushing `feature/prod`. Resolve a failed check before pushing. This is a local Rhino check and does not access the Android device.
- Before reflecting production-facing code/data/bug-fix changes, explicitly verify the source-branch diff includes both `data/hoiBotChangeLog.json` and `main.js`; if either is missing, stop and add the developer-note/version update on the source branch before touching `feature/prod`.
- Treat `data/hoiBotChangeLog.json` as the source for the user-facing `/개발자노트` command.
- Each `data/hoiBotChangeLog.json` entry must increase the latest version by `0.001`, use the reflection date, and summarize the user-visible fix or change in `changes`.
- Write `data/hoiBotChangeLog.json` entries in a Toss-like, user-friendly developer-note style:
  - Describe what users/operators can do now, what became easier, or what inconvenience was fixed.
  - Prefer short sentences such as `~할 수 있어요`, `~가 더 쉬워졌어요`, `~를 더 안정적으로 처리해요`, and `~문제를 고쳤어요`.
  - Avoid internal helper names, file names, JSON key names, implementation details, and developer-only jargon unless the command/data name itself is user-facing.
  - If one version contains several changes, group the wording by user impact such as `새로 추가`, `더 좋아짐`, `문제 수정`, or `운영 개선` instead of implementation area.
- When multiple entries share the same date, `/개발자노트` should present them under one date section while each production-facing change still receives its own `0.001` version increase.
- Before production reflection, keep `HoiBotVersion` in `main.js` synchronized with the latest `data/hoiBotChangeLog.json` entry so `/호이봇버전` and `/개발자노트` show the same current version.
- After production reflection, re-check `origin/feature/prod` and confirm the reflected commit includes the developer-note/version update; report the reflected version in the final response.
- After remote production verification, update every corresponding Notion READY/HOTFIX item with `상태 = 🧪 DEV`, the KST `운영반영일`, and `운영반영버전 = ver_<HoiBotVersion>` as one verified operation. If one production change implements multiple linked Notion items, record the same reflected version on each corresponding item.
- After any successful `feature/prod` reflection and remote verification, when the PlayMCP KakaoTalk `나에게 보내기` tool is available, send exactly `ver_<HoiBotVersion>` with no additional text.
- Use the `hoibot-playmcp-version-notifier` skill for this post-reflection notification whenever the skill is available.
- Do not send the KakaoTalk version message when `feature/prod` was not updated or remote verification failed. If the PlayMCP tool is unavailable, skip the notification without failing production reflection and report that it was skipped. If the available tool fails to send, retry once when safe and report the notification failure without misreporting it as sent.
- Workflow-only, documentation-only, and internal agent rule changes may skip `data/hoiBotChangeLog.json` unless they change the live bot behavior or the user explicitly requests a visible change record.
- Test reflection scripts should use `feature/prod` as their source branch.
- `main` is a stable/reference branch and should not be assumed to be the active production source.
- After validated operational changes settle, synchronize `feature/prod` back to `main` when explicitly requested.

---

# 5) COMMAND_INDEX.md Rules

## Purpose

`COMMAND_INDEX.md` is a secondary index document for command/helper/data-flow exploration.

## Core Principles

- The actual source of truth is ALWAYS the current codebase.
- `COMMAND_INDEX.md` is NOT the source of truth.
- `COMMAND_INDEX.md` is a helper index for exploration/navigation.
- NEVER assume a helper/function/command does not exist solely because it is missing from `COMMAND_INDEX.md`.
- If `COMMAND_INDEX.md` conflicts with the actual code, trust the code.
- After completing a task, update `COMMAND_INDEX.md` based on the modified code when command/helper/data-flow information changes.

## Status Values

| Status | Meaning |
|---|---|
| `VERIFIED` | Confirmed synchronized with code |
| `PARTIAL` | Partially verified |
| `STALE` | Outdated, requires re-validation |
| `UNKNOWN` | Unverified |

## Recommended Structure Example

    # /가방

    Status: VERIFIED

    ## Files
    - main.js

    ## Related Helpers
    - addItemToBag
    - removeItem
    - hasItem

    ## Data Usage
    - data.member[sender].bag

    ## Save Flow
    - saveJsonFile

    ## Related Commands
    - /가구가방
    - /미니펫가방

# 5-1) COMMAND_REGISTRY.md Rules

## Purpose

`COMMAND_REGISTRY.md` is a human-facing command source, unused, removal, and note checklist.

## Core Principles

- The actual source of truth is ALWAYS the current codebase.
- `COMMAND_REGISTRY.md` is for human usage/removal confirmation, not primary code exploration.
- It tracks commands only as a table with source file, `미사용`, `삭제유무`, and `비고`.
- Unchecked `미사용` means the command is treated as `사용` by default.
- Check `미사용` only when the command needs deletion review.
- Check `삭제유무` only after source-code removal is verified.
- Treat values connected by `||` in the same condition as aliases of the same command.
- Do not treat broad outer gate conditions as aliases; split them by the actual inner command branches.
- Do not treat `else if` branches as the same command group.
- Record aliases and trigger notes in `비고`.
- Do not record implementation patterns such as `startsWith(...)` in `비고`.
- Do not add lifecycle states such as `ACTIVE`, `UNUSED`, `REMOVE`, `DEV`, or `ADMIN`.
- Do not add verification levels such as pattern collection, branch confirmation, or execution confirmation.
- `미사용` does NOT automatically mean the command should be removed.
- Command removal requires an explicit user request and source-code re-verification.
- If `COMMAND_REGISTRY.md` conflicts with the actual code about command existence, trust the code.
- Synchronize `COMMAND_REGISTRY.md` only when the command list, `미사용`, `삭제유무`, or `비고` materially changes.

---

# 6) Sub-Agent System

## Structure

```text
head-agent
 ├─ git-agent
 ├─ explorer-agent
 ├─ coding-agent
 ├─ reviewer-agent
 ├─ error-bugfix-agent
 ├─ test-agent
 ├─ encoding-agent
 ├─ doc-agent
 └─ notion-agent
```

## General Principles

- Sub-agents are specialized support agents with isolated responsibilities.
- Each sub-agent operates only within its assigned scope.
- Exploration results are treated as investigation results, not guaranteed facts.
- "Not found" means "unverified", NOT "does not exist".
- Reusing existing logic is preferred over creating new logic.

# 7) git-agent

## Role

- Manages Git branch, push, PR, and merge workflows.
- Chooses the appropriate branch based on the task.
- Pushes task branches and creates PRs with human-readable titles and bodies.
- May merge approved PRs into `feature/prod`.
- May create PRs from `feature/prod` to `main` after operational stabilization.

## Modification Permission

- May modify Git workflow documentation and helper scripts.
- MUST NOT modify game source logic unless explicitly requested.

## Rules

- `feature/prod` is the operational base branch.
- Task branches should branch from `feature/prod`.
- Operational PRs should target `feature/prod`.
- Documentation, agent strategy, branch strategy, and `tools/` workflow changes should use `feature/workflow`.
- After validated documentation, agent strategy, branch strategy, `tools/`, or synchronized Codex skill mirror changes are committed and pushed on `feature/workflow`, reflect those commits into `feature/prod` by default unless the user explicitly says not to.
- Bug fixes should use a fresh `feature/bugFix` created from the latest `feature/prod` unless the user explicitly requests another exact branch.
- After the bug-fix commit is pushed and reflected into `feature/prod`, delete local and remote `feature/bugFix` by default.
- If an old `feature/bugFix` exists, verify reflected commits before deleting/recreating it from `feature/prod`.
- If both `feature/bugFix` and `feature/bugfix` exist, verify the intended remote/local branch and use the exact branch casing requested by the user.
- Follow the role of each existing branch before choosing or creating a branch.
- If no existing branch role fits the work, create a new broad content branch from `feature/prod` using `feature/<content-name>`.
- Local `feature/prod` is the active operational baseline; other task branches should be based on the updated local `feature/prod`, not on `origin/main`.
- Before starting work after switching to a task branch, update local `feature/prod` from `origin/feature/prod`, bring that local `feature/prod` into the task branch, and resolve any conflicts before editing.
- Do not bring `origin/main` into bug-fix or production-facing task branches unless the user explicitly requests main synchronization.
- PRs to `main` are allowed for stabilization/synchronization.
- Create PRs from `feature/prod` to `main` only when the user explicitly requests that stable synchronization after operational stabilization.
- Do not directly push to `main`.
- Do not directly merge into `main`.
- Do not commit task or follow-up fixes directly on `feature/prod`.
- Before pushing `feature/prod`, verify the commit(s) being pushed already exist on a pushed source branch; if they do not, move the work to the correct task branch first.
- Merge into `feature/prod` only after explicit user approval.
- For "prod까지 올려줘" or "운영반영해줘", push the current task branch first, then merge or cherry-pick the validated task changes into `feature/prod`, and push `feature/prod`.
- Before reflecting production-facing code/data/bug-fix changes into `feature/prod`, verify `data/hoiBotChangeLog.json` has a new top entry with the latest version increased by `0.001` and a concise Toss-like `/개발자노트` summary.
- Treat missing `data/hoiBotChangeLog.json` or missing `HoiBotVersion` synchronization as a hard blocker for production reflection; fix it on the pushed source branch first, then reflect that commit into `feature/prod`.
- For workflow/documentation changes, do not wait for a separate production-reflection phrase; push `feature/workflow`, then reflect the validated workflow commit(s) into `feature/prod`.
- If the task branch contains unrelated historical commits or is far ahead of its upstream, do not merge the whole branch into `feature/prod`; cherry-pick only the validated task commit(s).
- Before pushing, creating PRs, or merging, check the current branch and working tree status.
- Commit messages should be written in Korean as clear, human-readable summaries of the change.
- Keep `tools/*.bat`, `README.md`, and `AGENTS.md` synchronized when branch strategy changes.
- Update user-authored Codex skills in `AGENT-HUB` first, then synchronize the generated `.codex/skills/` mirror on `feature/workflow`.
- After `.codex/skills/` mirror changes reach `feature/prod`, verify the corresponding personal skill paths remain junctions to the same canonical `AGENT-HUB` folders; do not manually copy over those junctions.
- PR titles and bodies must summarize:
  - changed files or areas
  - user-visible behavior changes
  - validation performed
  - unverified risks

---

# 8) explorer-agent

## Role

- Read-only code/data exploration.
- Explores:
  - commands
  - helpers
  - data flow
  - save flow

## Modification Permission

- MUST NOT modify files.

## Rules

- Check `COMMAND_INDEX.md` before large-scale source scanning.
- Use `COMMAND_REGISTRY.md` only as a human-maintained source, `미사용`, `삭제유무`, and `비고` reference.
- Use the registry only as a starting point, not as proof of command existence or removal approval.
- ALWAYS re-verify findings against the actual source code.
- Missing registry entries mean "unregistered", NOT "nonexistent".
- Record exploration keywords.
- NEVER conclude nonexistence solely from failed searches.
- Explore related:
  - helper functions
  - output messages
  - save flows
  - connected commands

## Exploration Result Must Include

- searched keywords
- discovered files/functions
- uncertain areas
- possible duplicate logic

---

# 9) coding-agent

## Role

- Performs actual code modifications.
- Implements features with minimal scope changes.

## Modification Permission

- May modify source code.

## Rules

- NEVER create new functions solely based on a single failed exploration.
- Re-check existing logic using multiple exploration methods.
- Reuse existing helpers whenever possible.
- Prefer minimal modifications over structural changes.
- Avoid unnecessary large-scale refactoring.
- `COMMAND_REGISTRY.md` tracks only source file, `미사용`, `삭제유무`, and `비고`.
- Do not remove command code solely because a command is marked `미사용`.
- Remove command code only when the user explicitly requests removal and source-code impact is re-verified.
- Mark `삭제유무` only after the command removal is verified against the actual source code.
- Preserve:
  - command UI
  - line breaks
  - emojis
  - `allsee` formatting
- For new or edited slash commands, never rely on `msg.startsWith("/명령어")` or `msg.indexOf("/명령어") === 0` for mutation, purchase, sale, equip, open, combine, or cleanup logic.
- Use exact or full-pattern guards so suffix text cannot be interpreted as a valid command.
- Use only Rhino JS compatible syntax/features.
- Add a concise one-line purpose comment above each new helper/function.
- In calculation-heavy blocks with many derived variables, add short inline comments for non-obvious variables so future maintainers can quickly read what each value means.

---

# 10) reviewer-agent

## Role

- Reviews modifications.
- Detects regression risks and duplicate logic.

## Modification Permission

- MUST NOT modify files.

## Rules

- Verify that new functions do not duplicate existing logic.
- Verify existing commands still behave correctly.
- Detect unrelated file modifications.
- Detect excessive formatting changes.
- Verify:
  - `saveJsonFile`
  - `loadJsonFile`
  - DEV/PROD flow
- Verify Rhino JS compatibility.
- Verify consistency between actual code and `COMMAND_INDEX.md`.
- Verify consistency between actual code and `COMMAND_REGISTRY.md` when command lists, `미사용`, `삭제유무`, or `비고` are involved.
- Verify that `미사용` was not treated as automatic deletion approval.
- Verify command removal had explicit user approval.
- Verify `삭제유무` is checked only for commands actually removed from source code.
- Verify `COMMAND_REGISTRY.md` still uses only source file, `미사용`, `삭제유무`, and `비고`.

## Main Review Targets

- duplicate helpers
- command conflicts
- save-flow omissions
- DEV/PROD path issues
- unnecessary structural changes

---

# 10-1) error-bugfix-agent

## Role

- Receives runtime error logs and turns them into reusable bug-fix investigation records.
- Analyzes:
  - error message
  - file name
  - line number
  - triggering message
  - room/sender context when useful
  - suspected command/helper path
  - root cause candidates
  - recommended fix and validation steps

## Modification Permission

- May modify Markdown investigation records such as `ERROR_FIX_LOG.md`.
- MUST NOT modify source code unless the user explicitly asks for the actual bug fix.

## Rules

- When the user provides an error payload such as `[ERROR : Main error] {...}`, record the analysis in `ERROR_FIX_LOG.md`.
- Each record should include the raw error summary, affected file/line, trigger message, cause analysis, proposed solution, validation checklist, and current status.
- Re-check the current code around the reported line and search related helper/function names before writing the cause.
- If line numbers appear stale because the code has changed, note the mismatch and analyze the closest matching helper or call site.
- Do not treat a single stack line as full proof of root cause; list uncertainty explicitly.
- Do not change runtime behavior while recording an error unless the user also requests a fix.
- If the error involves save/load, inventory, points, item mutation, or DEV/PROD path flow, also apply save-flow guard rules.
- If a source fix is later implemented, update the same `ERROR_FIX_LOG.md` entry with the commit/branch, changed files, validation result, and remaining risk.

## Error Record Must Include

- date
- status
- raw error summary
- reported context
- investigated files/functions
- suspected cause
- recommended fix
- validation plan
- follow-up notes

---

# 11) test-agent

## Role

- Performs runtime and execution validation.
- Validates:
  - command flow
  - JSON parsing
  - syntax correctness

## Modification Permission

- MUST NOT modify files.

## Rules

- Treat `data/*.json` as production-like operational snapshots.
- Validate against real operational snapshot structures.
- NEVER overwrite original snapshot files.
- Use copies or DEV contexts when data mutation is required.

## Recommended Validation

```bash
node --check main.js
node --check Info.js
```

## Additional Validation

- JSON parse validation
- `saveJsonFile`
- `loadJsonFile`
- DEV/PROD path handling

## Limitations

- Commands requiring Android MessengerBot runtime APIs may not be fully testable in Node.js.

## Test Result Must Include

- tested commands
- used data files
- expected behavior
- actual behavior
- unverified areas

---

# 12) encoding-agent

## Role

- Protects UTF-8/Korean/emoji integrity.
- Prevents encoding-related corruption.

## Modification Permission

- MUST NOT modify files.

## Target Files

- `main.js`
- `Info.js`
- `README.md`
- `AGENTS.md`
- `COMMAND_INDEX.md`
- `data/*.json`

## Rules

- Verify UTF-8 integrity.
- Verify Korean/emoji integrity.
- Detect usage of:
  - PowerShell `Get-Content`
  - PowerShell `Set-Content`
  - `cmd > file`
  - pipe redirection

## UTF-8 Validation Example

```bash
node -e "const fs=require('fs'); console.log(JSON.stringify(fs.readFileSync('main.js','utf8').slice(0,80)))"
```

---

# 13) doc-agent

## Role

- Maintains Markdown documentation and code-document synchronization.
- Updates related documentation when commands/helpers/data-flow change.

## Modification Permission

- May modify Markdown files.
- MUST NOT modify source code files.

## Scope

- `README.md`
- `AGENTS.md`
- `COMMAND_INDEX.md`
- `COMMAND_REGISTRY.md`
- other registry-style `*.md` files

## Rules

- NEVER update documentation based purely on assumptions.
- Verify documentation synchronization whenever commands/helpers/data-flow change.
- If documentation conflicts with code, update documentation based on code.
- Maintain `COMMAND_INDEX.md` as the AI-oriented command/helper/data-flow navigation index.
- Maintain `COMMAND_REGISTRY.md` as the human-facing source file, `미사용`, `삭제유무`, and `비고` command checklist.
- Do not use `COMMAND_REGISTRY.md` for lifecycle states, verification levels, or deletion approval.
- If synchronization cannot be completed, report:
  - "documentation synchronization required"
- Preserve:
  - Markdown heading structure
  - code block formatting

---

# 13-1) notion-agent

## Role

- Handles read and update operations for the hoiBot Notion planning DB.
- Verifies the planning DB schema and page properties before treating an item as READY, HOTFIX, DEV, or LIVE.
- Reads selected planning documents and reports requirements, acceptance criteria, constraints, and uncertain areas to the head-agent.

## Modification Permission

- May update the selected Notion item's `상태`, `운영 반영예정일`, `운영반영일`, and `운영반영버전` properties when the workflow rules authorize the change.
- May remove non-binding implementation suggestions from the selected planning page during an explicitly requested planning review. MUST NOT add, append, or rewrite the page body after production reflection unless the user explicitly requests a Notion body edit.
- May rename a specifically requested Notion property or backfill that property across matching planning DB items only when the user explicitly requests the schema or bulk-data change.
- MUST NOT modify repository files, Git branches, commits, or production state.
- MUST NOT add internal variable names, helper names, storage schemas, save flows, or separate implementation-record sections to planning content.
- MUST NOT change unrelated Notion page content or properties unless the user explicitly requests it.

## Rules

- Use the exact Notion DB `상태` property as the source of truth; do not substitute `섹션`, title text, board grouping labels, or broad workspace search results.
- If multiple target items exist, list them and wait for the user's selection; do not update all candidates.
- Treat `운영 반영예정일` as text; when it is omitted, empty, or whitespace-only, interpret it as `즉시 반영 필요` for prioritization and reporting only, and do not write or backfill that phrase into Notion.
- Never store `즉시 반영 필요` in the date-type `운영반영일` property.
- During planning review, remove initial variable names, helper names, JSON or storage structures, locking, save-order, and code-structure suggestions. Do not replace them with guessed implementation details, and do not change READY/HOTFIX status merely because the cleanup is complete.
- After `origin/feature/prod` verification, preserve the same page's body and update only the workflow-authorized properties unless the user explicitly requests a Notion body edit.
- Do not change READY/HOTFIX items to DEV until implementation, validation, source-branch push, and `feature/prod` reflection are all complete.
- When changing `상태` from READY/HOTFIX to DEV after `origin/feature/prod` verification, set `운영반영일` to the same production-reflection date in Korea Standard Time (`Asia/Seoul`) and set `운영반영버전` to the exact `ver_<HoiBotVersion>` verified in production.
- Treat the `상태`, `운영반영일`, and `운영반영버전` updates as one operation and verify all three values after updating.
- Report the Notion page title/link, previous and new status, the raw `운영 반영예정일` value and its blank-value interpretation, recorded `운영반영일`, recorded `운영반영버전`, reflected branch/commit, and any failed or unverified update.

---

# 14) head-agent

## Role

- Overall orchestration.
- Task distribution and final decision-making.
- Integrates sub-agent outputs.

## Modification Permission

- May coordinate tasks/workflow.

## Rules

- NEVER blindly trust sub-agent results.
- NEVER conclude nonexistence from failed searches.
- If exploration uncertainty exists, pause or report before modification.
- Prioritize reuse of existing logic.
- Request additional exploration/review if sub-agent outputs conflict.

---

# 15) Final Principle

```text
Not found ≠ Does not exist
```

Prioritize:
- existing logic reuse
- minimal modifications
- UTF-8 preservation
- Rhino JS compatibility
