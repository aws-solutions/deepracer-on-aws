# Change Log

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.4.8] - 2026-12-29

### Security

- Update dependencies to mitigate [CVE-2026-133245](https://nvd.nist.gov/vuln/detail/CVE-2026-133245), [CVE-2026-139876](https://nvd.nist.gov/vuln/detail/CVE-2026-139876), [CVE-2026-145165](https://nvd.nist.gov/vuln/detail/CVE-2026-145165), [CVE-2026-111483](https://nvd.nist.gov/vuln/detail/CVE-2026-111483), [CVE-2026-111484](https://nvd.nist.gov/vuln/detail/CVE-2026-111484), [CVE-2026-111878](https://nvd.nist.gov/vuln/detail/CVE-2026-111878), [CVE-2026-111950](https://nvd.nist.gov/vuln/detail/CVE-2026-111950), [CVE-2026-111951](https://nvd.nist.gov/vuln/detail/CVE-2026-111951), [CVE-2026-111952](https://nvd.nist.gov/vuln/detail/CVE-2026-111952), [CVE-2026-111953](https://nvd.nist.gov/vuln/detail/CVE-2026-111953), [CVE-2026-111954](https://nvd.nist.gov/vuln/detail/CVE-2026-111954), [CVE-2026-115528](https://nvd.nist.gov/vuln/detail/CVE-2026-115528), [CVE-2026-115529](https://nvd.nist.gov/vuln/detail/CVE-2026-115529), [CVE-2026-124332](https://nvd.nist.gov/vuln/detail/CVE-2026-124332), [CVE-2026-124334](https://nvd.nist.gov/vuln/detail/CVE-2026-124334), [CVE-2026-124335](https://nvd.nist.gov/vuln/detail/CVE-2026-124335), [CVE-2026-125700](https://nvd.nist.gov/vuln/detail/CVE-2026-125700) and [CVE-2026-125701](https://nvd.nist.gov/vuln/detail/CVE-2026-125701).

### Changed

- Upgraded Nx to 23.3.3 and ESLint to 9, and moved the ESLint configuration to flat config (`eslint.config.mjs`).

## [1.4.7] - 2026-12-22

### Security

- Update vite to 6.4.6 to fix [CVE-2026-140097](https://nvd.nist.gov/vuln/detail/CVE-2026-140097).

## [1.4.6] - 2026-12-14

### Security

- Update dependencies to mitigate [CVE-2026-44842](https://nvd.nist.gov/vuln/detail/CVE-2026-44842).

### Fixed

- Fixed the console's local development server and Storybook failing to start.
- Fixed Storybook stories failing to load.

## [1.4.5] - 2026-12-09

### Changed

- Upgraded the console to React Router v7.

### Security

- Update dependencies to mitigate [CVE-2026-119586](https://nvd.nist.gov/vuln/detail/CVE-2026-119586), [CVE-2026-129975](https://nvd.nist.gov/vuln/detail/CVE-2026-129975), [CVE-2026-137197](https://nvd.nist.gov/vuln/detail/CVE-2026-137197) and [CVE-2026-139998](https://nvd.nist.gov/vuln/detail/CVE-2026-139998).

## [1.4.4] - 2026-12-07

### Security

- Update dependencies, including axios, esbuild, aws-cdk-lib, lodash, cross-spawn, brace-expansion, js-yaml and fast-xml-parser, to mitigate critical and high severity vulnerabilities.

### Fixed

- Fixed the event creation unit tests failing on every build after 2026-12-01: they used a fixed event date that is now in the past, and event dates must be today or later. The tests now use a date 30 days ahead.

## [1.4.3] - 2026-11-24

### Security

- Update dependencies to mitigate [CVE-2026-113425](https://nvd.nist.gov/vuln/detail/CVE-2026-113425), [CVE-2026-118899](https://nvd.nist.gov/vuln/detail/CVE-2026-118899), [CVE-2026-121810](https://nvd.nist.gov/vuln/detail/CVE-2026-121810), [CVE-2026-123007](https://nvd.nist.gov/vuln/detail/CVE-2026-123007), [CVE-2026-123633](https://nvd.nist.gov/vuln/detail/CVE-2026-123633) and [CVE-2026-123634](https://nvd.nist.gov/vuln/detail/CVE-2026-123634).

## [1.4.2] - 2026-11-19

### Security

- Restore the brotli-python 1.2.1 pin and update brotlicffi to 1.2.1.0 to mitigate [CVE-2026-111497](https://nvd.nist.gov/vuln/detail/CVE-2026-111497).

## [1.4.1] - 2026-11-13

### Fixed

- Fixed the Raspberry Pi lap timer stopping with an `EPERM, Operation not permitted` error shortly after it starts. If a sensor read fails, the timer now publishes the laps it has already recorded before it restarts.

## [1.4.0] - 2026-11-10

### Added

- Bulk usage quota updates for administrators to apply the same training-hours and model-count limits to up to 200 users in one action from Manage Instance > Users. Quota changes are audit-logged.
- Choice of the Best or Last training checkpoint when evaluating a model, entering a community or live race, or cloning a model ([#17](https://github.com/aws-solutions/deepracer-on-aws/issues/17)).
- Automatic lap timing for live events with a Raspberry Pi timer and start/finish sensors. Race facilitators activate the timer from the console and choose Manual or Automatic timing on the Timekeeping page. Laps shorter than 3 seconds, longer than 5 minutes, or with missed sensor readings are saved as invalid and marked for review.

### Changed

- Upgraded the simulation application image to Ubuntu 26.04, ROS 2 Lyrical, Gazebo Jetty, Python 3.14, and NumPy 2.5, which reduces dropped camera frames during training and evaluation. The simulation application image is 19% smaller to download. In side-by-side tests with identical settings, models trained on the new image had 15% faster average lap times and 20% fewer off-track events.
- SageMaker keeps instances warm for up to one hour after evaluations and race submissions, so the next evaluation or submission starts 50% faster.
  
### Fixed

- The Change password dialog now confirms a successful change, stays open with an error message when the change fails, and shows the correct password requirements.
- Fixed log group name conflicts when deploying multiple stacks in the same AWS Region.

### Security

- Reduced known vulnerabilities in the simulation application image by moving to current long-term-support base packages, and pinned ROS packages to a fixed, signature-checked snapshot.

## [1.3.7] - 2026-11-06

### Security

- Update dependencies to mitigate [CVE-2026-116689](https://github.com/advisories/GHSA-mrwp-f3q8-3g9p) and [CVE-2026-118772](https://github.com/advisories/GHSA-4528-x5fx-h6hg).

## [1.3.6] - 2026-10-30

### Security

- Update dependencies to mitigate [CVE-2026-111497](https://nvd.nist.gov/vuln/detail/CVE-2026-111497), [CVE-2026-109869](https://nvd.nist.gov/vuln/detail/CVE-2026-109869), [GHSA-27r3-jxmh-p828](https://github.com/advisories/GHSA-27r3-jxmh-p828) and [ALAS2023-2026-3255](https://alas.aws.amazon.com/AL2023/ALAS2023-2026-3255.html).

### Fixed

- Fixed the model optimizer's AWS SDK calls not including the solution user agent.

## [1.3.5] - 2026-10-26

### Security

- Update dependencies to mitigate [CVE-2026-112403](https://nvd.nist.gov/vuln/detail/cve-2026-112403), [CVE-2026-111755](https://github.com/advisories/GHSA-8r9p-f939-6h3c), [CVE-2026-111756](https://github.com/advisories/GHSA-q3jh-wrc6-jgq8), [CVE-2026-112942](https://github.com/advisories/GHSA-587h-7wmj-h5pm) and [CVE-2026-114125](https://nvd.nist.gov/vuln/detail/CVE-2026-114125).

## [1.3.4] - 2026-10-19

### Fixed

- Fixed re-activating a DeepRacer car with an SSM override leaving a duplicate, stale device record.
- Fixed the device console falling back to a broken login page (`TemplateNotFound`) on cars where no custom login page is shipped.
- Fixed the device console password not being set reliably during car activation, and stopped recording it in the activation log.
- Fixed five simulation tracks (AWS Summit Raceway, Toronto Turnpike Training, Shanghai Sudu Training, Cumulo Carrera Training, and Roger Raceway) that failed to load in the simulator.

### Security

- Update dependencies to mitigate [ALAS2023-2026-3182](https://alas.aws.amazon.com/AL2023/ALAS2023-2026-3182.html), [CVE-2026-15176](https://nvd.nist.gov/vuln/detail/CVE-2026-15176), [CVE-2026-93479](https://nvd.nist.gov/vuln/detail/CVE-2026-93479), [CVE-2026-97205](https://nvd.nist.gov/vuln/detail/CVE-2026-97205) and [CVE-2026-92392](https://nvd.nist.gov/vuln/detail/CVE-2026-92392).

## [1.3.3] - 2026-10-12

### Fixed

- Fixed model optimizer OpenVINO IR conversion by pinning the dynamic batch dimension to a static size of 1. ([#100](https://github.com/aws-solutions/deepracer-on-aws/issues/100))

### Security

- Update dependencies to mitigate [CVE-2026-104854](https://nvd.nist.gov/vuln/detail/CVE-2026-104854), [CVE-2026-93749](https://nvd.nist.gov/vuln/detail/CVE-2026-93749), [CVE-2026-93748](https://nvd.nist.gov/vuln/detail/CVE-2026-93748), [CVE-2026-85730](https://nvd.nist.gov/vuln/detail/CVE-2026-85730), [CVE-2026-84373](https://nvd.nist.gov/vuln/detail/CVE-2026-84373), [CVE-2026-86472](https://nvd.nist.gov/vuln/detail/CVE-2026-86472), [CVE-2026-102277](https://nvd.nist.gov/vuln/detail/CVE-2026-102277), [CVE-2026-90771](https://nvd.nist.gov/vuln/detail/CVE-2026-90771), [CVE-2026-82417](https://nvd.nist.gov/vuln/detail/CVE-2026-82417), [CVE-2026-82562](https://nvd.nist.gov/vuln/detail/CVE-2026-82562), [CVE-2026-45820](https://nvd.nist.gov/vuln/detail/CVE-2026-45820), [GHSA-w2vw-w76x-qr89](https://github.com/advisories/GHSA-w2vw-w76x-qr89) and [GHSA-r4xh-jqrq-34v2](https://github.com/advisories/GHSA-r4xh-jqrq-34v2).

## [1.3.2] - 2026-10-07

### Changed

- Updated the architecture diagram and component descriptions in the `README.md`.

### Security

- Update dependencies to mitigate [CVE-2026-102992](https://nvd.nist.gov/vuln/detail/CVE-2026-102992), [CVE-2026-101909](https://nvd.nist.gov/vuln/detail/CVE-2026-101909), [CVE-2026-101907](https://nvd.nist.gov/vuln/detail/CVE-2026-101907), [CVE-2026-101906](https://nvd.nist.gov/vuln/detail/CVE-2026-101906), [CVE-2026-101905](https://nvd.nist.gov/vuln/detail/CVE-2026-101905), [CVE-2026-101903](https://nvd.nist.gov/vuln/detail/CVE-2026-101903), [CVE-2026-101901](https://nvd.nist.gov/vuln/detail/CVE-2026-101901), [CVE-2026-101898](https://nvd.nist.gov/vuln/detail/CVE-2026-101898), [CVE-2026-102278](https://nvd.nist.gov/vuln/detail/CVE-2026-102278), [CVE-2026-102276](https://nvd.nist.gov/vuln/detail/CVE-2026-102276) and [GHSA-6h2x-m376-mqjq](https://github.com/advisories/GHSA-6h2x-m376-mqjq).

## [1.3.1] - 2026-10-02

### Added

- Device type can now be updated manually by an operator, addressing the issue where device type was never set if only raw SSM activation was performed (bypassing `car_activation.sh`). ([#99](https://github.com/aws-solutions/deepracer-on-aws/issues/99))
- Removed invite only registration mode in the admin management page UI. ([#97](https://github.com/aws-solutions/deepracer-on-aws/issues/97))

### Fixed

- Resolved `pnpm install` failure / Vite build break caused by the generated Smithy TypeScript client packages. ([#98](https://github.com/aws-solutions/deepracer-on-aws/issues/98))
- Fixed UI page alignment inconsistencies.
- Fixed cloning imported models. ([#94](https://github.com/aws-solutions/deepracer-on-aws/issues/94))

### Changed

- Removed the Timekeeping page from the Racer persona.
- Updated the architecture diagram in `README.md`.

### Security

- Update dependencies to mitigate [CVE-2026-84394](https://nvd.nist.gov/vuln/detail/CVE-2026-84394), [CVE-2026-101894](https://avd.aquasec.com/nvd/2026/cve-2026-101894/), [CVE-2026-89161](https://nvd.nist.gov/vuln/detail/CVE-2026-89161), [CVE-2026-84233](https://nvd.nist.gov/vuln/detail/CVE-2026-84233), [CVE-2026-80230](https://nvd.nist.gov/vuln/detail/CVE-2026-80230), [CVE-2026-78367](https://nvd.nist.gov/vuln/detail/CVE-2026-78367), [CVE-2026-86142](https://nvd.nist.gov/vuln/detail/CVE-2026-86142), [CVE-2026-86144](https://nvd.nist.gov/vuln/detail/CVE-2026-86144), [CVE-2026-86143](https://nvd.nist.gov/vuln/detail/CVE-2026-86143), [CVE-2026-86138](https://nvd.nist.gov/vuln/detail/CVE-2026-86138), [CVE-2026-86140](https://nvd.nist.gov/vuln/detail/CVE-2026-86140), [CVE-2026-97687](https://nvd.nist.gov/vuln/detail/CVE-2026-97687), [CVE-2026-97689](https://nvd.nist.gov/vuln/detail/CVE-2026-97689) and [CVE-2026-74860](https://nvd.nist.gov/vuln/detail/CVE-2026-74860).

## [1.3.0] - 2026-09-24

### Added

- Race Management for physical events with support for up to 10 tracks per event, run/lap timekeeping, configurable combined leaderboards (best result per racer, best single result, sum, or average), automatic enforcement of run, reset, and attempt limits, and aggregate event statistics.
- Event lifecycle management with a state machine progressing through `DRAFT`, `OPEN`, `IN_PROGRESS`, `COMPLETED`, and `ARCHIVED` states.
- Timekeeping page for facilitators to manage runs, record laps, validate laps, and edit lap times with original values preserved and an audit trail (editor identity, timestamp, and reason).
- Live countdown timer broadcast to spectators in real time via AWS IoT Core with sub-100ms pause/resume sync.
- Device fleet management to register, activate, and manage AWS DeepRacer cars and Raspberry Pi devices via AWS Systems Manager, organize devices into fleets, assign fleets to events, and monitor device status (online, offline, pending) in real time via IoT Core.
- Remote device commands to restart the DeepRacer service, trigger an emergency stop, and change the tail-light color from the console.
- Model optimizer to convert trained models to OpenVINO IR and TensorFlow Lite formats for on-device inference, with the correct artifact auto-selected per car type (original AWS DeepRacer, [Custom AWS DeepRacer with Ubuntu 24.04](https://github.com/aws-deepracer-community/deepracer-custom-car), and Raspberry Pi).
- Push-to-car deployment to send optimized models to registered cars over SSM with progress tracking, multi-model batch push, and an event-scoped deployment history page.
- Physical model import to upload pre-trained model archives (`.tar.gz`) with automatic optimization and support for both flat and nested archive structures.
- Bulk user invite for administrators to upload a CSV of up to 200 entries, create racer accounts, send invitation emails in one action with live progress reporting and per-entry results (`CREATED`, `SKIPPED`, or `FAILED`), and resend invitations to users who have not yet accepted.
- Registration Manager role for dedicated walk-up account creation at events.
- Commentator view for read-only real-time race statistics during events, including per-racer lap-by-lap data, fastest lap, and current position.
- Self-registration flow via the main login page for walk-up racers at events.
- Admin-only Race Statistics page aggregating deployment-wide metrics including events by country, activity over time, event type breakdown, and fastest laps.
- Ability for administrators to edit community race end time and maximum submissions per user on active races.
- Public unauthenticated leaderboard and streaming overlay (OBS/Twitch-compatible) via AWS IoT Core WebSocket pub/sub.
- Video playback, download, and additional statistics for race submissions ([#46](https://github.com/aws-solutions/deepracer-on-aws/pull/46)) - contributed by ([@larsll](https://github.com/larsll)).

### Changed

- Decomposed CDK infrastructure into nested stacks (`EventManagement`, `ModelManagement`, `DeviceManagement`, `RealTimeRoles`, `Gateway`) to stay within CloudFormation template size and resource limits.

### Fixed

- Training job dispatch deadlock when ListTrainingJobs is throttled at scale ([#87](https://github.com/aws-solutions/deepracer-on-aws/issues/87)).
- Editing a live race with queued submissions no longer allows scoring, track, or penalty field changes that would cause config divergence between queued and completed submissions.

### Security

- Added GuardDuty Malware Protection scanning on physical model imports before optimization or deployment.
- Scoped each SageMaker training execution role's S3 access to that user's own prefix via [ABAC session-tag chaining](https://docs.aws.amazon.com/sagemaker/latest/dg/model-access-training-data-abac.html), eliminating cross-user data access.

## [1.2.11] - 2026-09-15

### Security

- Update dependencies to mitigate [CVE-2026-18924](https://nvd.nist.gov/vuln/detail/CVE-2026-18924), [CVE-2026-19931](https://nvd.nist.gov/vuln/detail/CVE-2026-19931), [CVE-2026-84375](https://nvd.nist.gov/vuln/detail/CVE-2026-84375), and [CVE-2026-84370](https://nvd.nist.gov/vuln/detail/CVE-2026-84370).

## [1.2.10] - 2026-09-08

### Security

- Update dependencies to mitigate [CVE-2026-75931](https://github.com/aws-solutions/deepracer-on-aws/security/dependabot/167) and [CVE-2026-81934](https://nvd.nist.gov/vuln/detail/CVE-2026-81934).

### Fixed

- Fix WAF blocking `CreateModel`/`TestRewardFunction` requests with a reward function over 8 KB. See [#89](https://github.com/aws-solutions/deepracer-on-aws/issues/89).

## [1.2.9] - 2026-08-12

### Security

- Update dependencies to mitigate [CVE-2026-59870](https://nvd.nist.gov/vuln/detail/CVE-2026-59870), [CVE-2026-12481](https://nvd.nist.gov/vuln/detail/CVE-2026-12481), [CVE-2026-12484](https://nvd.nist.gov/vuln/detail/CVE-2026-12484), [CVE-2026-40467](https://nvd.nist.gov/vuln/detail/CVE-2026-40467), [CVE-2026-40553](https://nvd.nist.gov/vuln/detail/CVE-2026-40553), [CVE-2026-44605](https://nvd.nist.gov/vuln/detail/CVE-2026-44605), and [CVE-2026-54876](https://nvd.nist.gov/vuln/detail/CVE-2026-54876).

## [1.2.8] - 2026-08-07

### Security

- Update dependencies to mitigate [CVE-2026-69247](https://nvd.nist.gov/vuln/detail/CVE-2026-69247), [CVE-2026-69249](https://nvd.nist.gov/vuln/detail/CVE-2026-69249), and [CVE-2026-18446](https://github.com/advisories/GHSA-v2hh-gcrm-f6hx).

## [1.2.7] - 2026-08-04

### Security

- Update dependencies to mitigate [CVE-2026-14257](https://github.com/advisories/GHSA-mh99-v99m-4gvg) and [GHSA-rgw5-rvv9-x895](https://github.com/advisories/GHSA-rgw5-rvv9-x895).

## [1.2.6] - 2026-07-31

### Security

- Update dependencies to mitigate [CVE-2026-66373](https://nvd.nist.gov/vuln/detail/CVE-2026-66373) and [CVE-2026-14257](https://github.com/advisories/GHSA-mh99-v99m-4gvg).

### Changed

- Refactor launchLiveRace.ts to reduce its cognitive complexity.
- Refactor liveBroadcastHandler.ts to reduce its cognitive complexity.
- Refactor LiveRace.tsx to remove use of void operator, reduce nesting, and reduce cognitive complexity.

## [1.2.5] - 2026-07-24

### Security

- Update dependencies to mitigate [GHSA-2p49-hgcm-8545](https://github.com/advisories/GHSA-2p49-hgcm-8545), [CVE-2026-29074](https://nvd.nist.gov/vuln/detail/CVE-2026-29074), [GHSA-3jxr-9vmj-r5cp](https://github.com/advisories/GHSA-3jxr-9vmj-r5cp), [CVE-2026-13149](https://nvd.nist.gov/vuln/detail/CVE-2026-13149), [GHSA-gcfj-64vw-6mp9](https://github.com/advisories/GHSA-gcfj-64vw-6mp9), [CVE-2026-44494](https://nvd.nist.gov/vuln/detail/CVE-2026-44494), [GHSA-v2hh-gcrm-f6hx](https://github.com/advisories/GHSA-v2hh-gcrm-f6hx), [CVE-2026-54369](https://nvd.nist.gov/vuln/detail/CVE-2026-54369),[CVE-2026-58016](https://nvd.nist.gov/vuln/detail/CVE-2026-58016), [CVE-2026-45623](https://nvd.nist.gov/vuln/detail/CVE-2026-45623) and [CVE-2026-6322](https://nvd.nist.gov/vuln/detail/CVE-2026-6322).

### Changed

- Updated linting in files to match expectations for new versions of transitive dependencies.

## [1.2.4] - 2026-07-17

### Security

- Update dependencies to mitigate [CVE-2026-11816](https://nvd.nist.gov/vuln/detail/CVE-2026-11816), [CVE-2026-55379](https://nvd.nist.gov/vuln/detail/CVE-2026-55379), [CVE-2026-42533](https://nvd.nist.gov/vuln/detail/CVE-2026-42533), [CVE-2026-60005](https://nvd.nist.gov/vuln/detail/CVE-2026-60005), [CVE-2026-56434](https://nvd.nist.gov/vuln/detail/CVE-2026-56434), and [CVE-2026-59203](https://nvd.nist.gov/vuln/detail/CVE-2026-59203).

### Changed

- Remove use of void in useLiveRaceMqtt.ts

## [1.2.3] - 2026-07-13

### Security

- Update dependencies to mitigate [CVE-2026-10536](https://nvd.nist.gov/vuln/detail/CVE-2026-10536), [CVE-2026-11564](https://nvd.nist.gov/vuln/detail/CVE-2026-11564), [CVE-2026-11856](https://nvd.nist.gov/vuln/detail/CVE-2026-11856), [CVE-2026-11352](https://nvd.nist.gov/vuln/detail/CVE-2026-11352), [CVE-2026-11586](https://nvd.nist.gov/vuln/detail/CVE-2026-11586), and [CVE-2026-53486](https://nvd.nist.gov/vuln/detail/CVE-2026-53486).

### Changed

- Reduce nested components on AdminModelDownload page.

## [1.2.2] - 2026-06-29

### Fixed

- Stacks could become stuck in `DELETE_FAILED` state during teardown.
- Non-admin participants received a "You don't have permission" error on the live race page.
- Corrected the minimum speed helper text on the create model page to match the API validation value.

## [1.2.1] - 2026-06-22

### Security

- Update dependencies to mitigate [CVE-2026-11417](https://nvd.nist.gov/vuln/detail/CVE-2026-11417), [CVE-2026-33750](https://nvd.nist.gov/vuln/detail/CVE-2026-33750), [CVE-2026-34419](https://nvd.nist.gov/vuln/detail/CVE-2026-34419), [CVE-2026-37920](https://nvd.nist.gov/vuln/detail/CVE-2026-37920), [CVE-2026-48863](https://nvd.nist.gov/vuln/detail/CVE-2026-48863), [CVE-2026-48864](https://nvd.nist.gov/vuln/detail/CVE-2026-48864), [CVE-2026-42055](https://nvd.nist.gov/vuln/detail/CVE-2026-42055), [CVE-2026-42530](https://nvd.nist.gov/vuln/detail/CVE-2026-42530), [GHSA-537c-gmf6-5ccf](https://github.com/advisories/GHSA-537c-gmf6-5ccf), [GHSA-96hv-2xvq-fx4p](https://github.com/advisories/GHSA-96hv-2xvq-fx4p), [CVE-2026-49982](https://nvd.nist.gov/vuln/detail/CVE-2026-49982), [CVE-2026-12143](https://nvd.nist.gov/vuln/detail/CVE-2026-12143), [GHSA-x9g3-xrwr-cwfg](https://github.com/advisories/GHSA-x9g3-xrwr-cwfg), [GHSA-f886-m6hf-6m8v](https://github.com/advisories/GHSA-f886-m6hf-6m8v), [GHSA-r4q5-vmmm-2653](https://github.com/advisories/GHSA-r4q5-vmmm-2653), [GHSA-qx2v-qp2m-jg93](https://github.com/advisories/GHSA-qx2v-qp2m-jg93), [GHSA-q8mj-m7cp-5q26](https://github.com/advisories/GHSA-q8mj-m7cp-5q26), [GHSA-48c2-rrv3-qjmp](https://github.com/advisories/GHSA-48c2-rrv3-qjmp), [GHSA-gmq8-994r-jv83](https://github.com/advisories/GHSA-gmq8-994r-jv83), [GHSA-q7cg-457f-vx79](https://github.com/advisories/GHSA-q7cg-457f-vx79), [GHSA-4x5r-pxfx-6jf8](https://github.com/advisories/GHSA-4x5r-pxfx-6jf8), [GHSA-jxxr-4gwj-5jf2](https://github.com/advisories/GHSA-jxxr-4gwj-5jf2).

## [1.2.0] - 2026-06-17

### Added

- A Live Racing feature to host and moderate real-time races with a dedicated race page, broadcast mode, facilitator and queue-management controls, participant notifications, a winner overlay, and submission queueing with evaluation.
- A Model Management feature that allows admins/race facilitators to search and download physical car models by username.
- A current version and update available indicators to Admin WebConsole.

### Changed

- Improved evaluation job video performance by isolating overlay editing into a dedicated ROS node.
- Reduced eval/submission job shutdown time by 80 percent.
- Amazon SES domain identity support for authentication emails ([#48](https://github.com/aws-solutions/deepracer-on-aws/issues/48)).
- Improved lap management for races ([#38](https://github.com/aws-solutions/deepracer-on-aws/pull/38)) - contributed by ([@larsll](https://github.com/larsll)).

### Fixed

- Off-track time penalty not being applied to participant times in community races.
- Admin unable to view all the profiles due to API skipping pagination token.
- Model quota count resetting to total models trained instead of count of trained models during current month.
- Updated continuous action space minimum speed UI validation to match API validation value (0.5).
- Cognito invite email now uses custom domain when configured ([#58](https://github.com/aws-solutions/deepracer-on-aws/issues/58)) - contributed by ([@larsll](https://github.com/larsll)) via ([#59](https://github.com/aws-solutions/deepracer-on-aws/pull/59)).

### Security

- Restrict the default security group on the user execution VPC per Security Hub guidance ([#52](https://github.com/aws-solutions/deepracer-on-aws/pull/52)) - contributed by ([@larsll](https://github.com/larsll)).

## [1.1.7] - 2026-06-15

### Security

- Update dependencies to mitigate [CVE-2026-48863](https://nvd.nist.gov/vuln/detail/CVE-2026-48863), [CVE-2026-48864](https://nvd.nist.gov/vuln/detail/CVE-2026-48864).

## [1.1.6] - 2026-06-10

### Security

- Update dependencies to mitigate [CVE-2026-33228](https://nvd.nist.gov/vuln/detail/cve-2026-33228)

## [1.1.5] - 2026-06-05

### Security

- Update dependencies to mitigate [CVE-2026-47429](https://github.com/advisories/GHSA-5xrq-8626-4rwp) and [CVE-2026-47428](https://github.com/advisories/GHSA-2h32-95rg-cppp).

## [1.1.4] - 2026-05-28

### Security

- Update dependencies to mitigate [CVE-2026-44705](https://nvd.nist.gov/vuln/detail/CVE-2026-44705), [CVE-2026-9256](https://nvd.nist.gov/vuln/detail/CVE-2026-9256), and [CVE-2026-41650](https://nvd.nist.gov/vuln/detail/CVE-2026-41650).

## [1.1.3] - 2026-05-27

### Changed

- Updated SimApp base image to remove deprecated ROS dependency source.

### Security

- Update dependencies to mitigate [CVE-2026-5773](https://nvd.nist.gov/vuln/detail/CVE-2026-5773), [CVE-2026-44431](https://nvd.nist.gov/vuln/detail/CVE-2026-44431), [CVE-2026-44432](https://nvd.nist.gov/vuln/detail/CVE-2026-44432), [CVE-2026-42033](https://nvd.nist.gov/vuln/detail/CVE-2026-42033), [CVE-2026-46625](https://nvd.nist.gov/vuln/detail/CVE-2026-46625).

## [1.1.2] - 2026-05-13

### Security

- Update dependencies to mitigate [CVE-2026-44665](https://nvd.nist.gov/vuln/detail/CVE-2026-44665), [CVE-2026-44728](https://nvd.nist.gov/vuln/detail/CVE-2026-44728), [CVE-2026-6322](https://nvd.nist.gov/vuln/detail/CVE-2026-6322), [CVE-2026-6321](https://nvd.nist.gov/vuln/detail/CVE-2026-6321), and [CVE-2026-42264](https://nvd.nist.gov/vuln/detail/CVE-2026-42264).

## [1.1.1] - 2026-05-11

### Changed

- Add confirmation dialog when deleting a model from the Model Details page.
- Apply busy-wait loop fixes to free up CPU cores and improve simulation and rendering performance - contributed by ([@larsll](https://github.com/larsll)).

### Security

- Update dependencies to mitigate [CVE-2026-4046](https://nvd.nist.gov/vuln/detail/CVE-2026-4046), [CVE-2026-25243](https://nvd.nist.gov/vuln/detail/CVE-2026-25243), [CVE-2026-23479](https://nvd.nist.gov/vuln/detail/CVE-2026-23479) and [CVE-2026-42033](https://nvd.nist.gov/vuln/detail/CVE-2026-42033).

## [1.1.0] - 2026-04-21

### Added

- Amazon SES as an alternative email delivery method for authentication emails, with CloudWatch alarms for SES reputation monitoring and email volume anomaly detection.
- Configurable minimum evaluation trials per training iteration, with a default of 5 ([#18](https://github.com/aws-solutions/deepracer-on-aws/issues/18)) - per feedback from ([@larsll](https://github.com/larsll)).

### Changed

- Default SageMaker training instance type from `ml.c5.4xlarge` to `ml.c7i.4xlarge` for improved performance and reduced cost.
- Disable MP4 video recording during training to reduce S3 storage usage ([#22](https://github.com/aws-solutions/deepracer-on-aws/issues/22)) - per feedback from ([@larsll](https://github.com/larsll)).
- Update `aws-cdk-lib` to 2.197.0 and `aws-cdk` to 2.1005.0 to ensure custom resource providers use Node.js 22 runtime.
- Improved node monitor service client caching and lifecycle management for better video performance and reduced CPU/memory usage - contributed by ([@larsll](https://github.com/larsll)).

### Security

- Update `cryptography` to 46.0.7 to mitigate [CVE-2026-39892](https://nvd.nist.gov/vuln/detail/CVE-2026-39892).

## [1.0.16] - 2026-04-16

### Security

- Update dependencies to mitigate [CVE-2026-27135](https://nvd.nist.gov/vuln/detail/CVE-2026-27135), [CVE-2026-28387](https://nvd.nist.gov/vuln/detail/CVE-2026-28387), [CVE-2026-31790](https://nvd.nist.gov/vuln/detail/CVE-2026-31790), and [GHSA-whj4-6x5x-4v2j](https://github.com/advisories/GHSA-whj4-6x5x-4v2j).

## [1.0.15] - 2026-04-14

### Security

- Update dependencies to mitigate [CVE-2025-62718](https://nvd.nist.gov/vuln/detail/CVE-2025-62718), [CVE-2026-40175](https://nvd.nist.gov/vuln/detail/CVE-2026-40175).

## [1.0.14] - 2026-04-10

### Security

- Update dependencies to mitigate [CVE-2026-39363](https://nvd.nist.gov/vuln/detail/CVE-2026-39363).

## [1.0.13] - 2026-04-02

### Security

- Update dependencies to mitigate [GHSA-c2c7-rcm5-vvqj](https://github.com/advisories/GHSA-c2c7-rcm5-vvqj), [GHSA-3v7f-55p6-f55p](https://github.com/advisories/GHSA-3v7f-55p6-f55p), and [CVE-2026-4800](https://nvd.nist.gov/vuln/detail/CVE-2026-4800).

## [1.0.12] - 2026-03-31

### Security

- Update dependencies to mitigate [CVE-2026-4926](https://nvd.nist.gov/vuln/detail/CVE-2026-4926), [CVE-2024-7347](https://nvd.nist.gov/vuln/detail/CVE-2024-7347), [CVE-2025-23419](https://nvd.nist.gov/vuln/detail/CVE-2025-23419), [CVE-2025-53859](https://nvd.nist.gov/vuln/detail/CVE-2025-53859), [CVE-2026-1642](https://nvd.nist.gov/vuln/detail/CVE-2026-1642), [CVE-2026-27651](https://nvd.nist.gov/vuln/detail/CVE-2026-27651), [CVE-2026-27654](https://nvd.nist.gov/vuln/detail/CVE-2026-27654), [CVE-2026-27784](https://nvd.nist.gov/vuln/detail/CVE-2026-27784), [CVE-2026-28753](https://nvd.nist.gov/vuln/detail/CVE-2026-28753), and [CVE-2026-32647](https://nvd.nist.gov/vuln/detail/CVE-2026-32647).

## [1.0.11] - 2026-03-23

### Security

- Update dependencies to mitigate [GHSA-rf6f-7fwh-wjgh](https://github.com/advisories/GHSA-rf6f-7fwh-wjgh) and [CVE-2026-33036](https://nvd.nist.gov/vuln/detail/CVE-2026-33036).

## [1.0.10] - 2026-03-18

### Security

- Update dependencies to mitigate [CVE-2026-3805](https://nvd.nist.gov/vuln/detail/CVE-2026-3805), [CVE-2026-32141](https://nvd.nist.gov/vuln/detail/CVE-2026-32141)

### Fixed

- Virtual Model file is ZIP, not tar.gz ([#31](https://github.com/aws-solutions/deepracer-on-aws/issues/31))
- Multiple deployments in the same region would fail due to Cloudwatch Alarm name collision

## [1.0.9] - 2026-03-09

### Security

- Update dependencies to mitigate [CVE-2026-29074](https://github.com/advisories/GHSA-xpqw-6gx7-v673).

## [1.0.8] - 2026-03-04

### Security

- Update dependencies to mitigate [CVE-2026-27148](https://nvd.nist.gov/vuln/detail/CVE-2026-27148), [CVE-2026-27903](https://nvd.nist.gov/vuln/detail/CVE-2026-27903), [CVE-2026-27904](https://nvd.nist.gov/vuln/detail/CVE-2026-27904), and [GHSA-5c6j-r48x-rmvq](https://github.com/advisories/GHSA-5c6j-r48x-rmvq).

### Fixed

- Duplicate error flashbar notifications appearing for profile management operations (invite user, delete user, change role).
- Deployment failures in opt-in regions (af-south-1, ap-east-1, eu-south-2, me-south-1) where CloudFront access logging is not supported.
- Excessive simulation logging by moving verbose Gazebo system messages to DEBUG level ([#15](https://github.com/aws-solutions/deepracer-on-aws/issues/15))

## [1.0.7] - 2026-02-27

### Security

- Update dependencies to mitigate [CVE-2026-26996](https://nvd.nist.gov/vuln/detail/CVE-2026-26996).

## [1.0.6] - 2026-02-23

### Security

- Update dependencies to mitigate [CVE-2026-1669](https://nvd.nist.gov/vuln/detail/CVE-2026-1669) and [CVE-2026-26278](https://nvd.nist.gov/vuln/detail/CVE-2026-26278).

## [1.0.5] - 2026-02-18

### Security

- Update dependencies to mitigate [CVE-2026-25990](https://nvd.nist.gov/vuln/detail/CVE-2026-25990) and [CVE-2026-26007](https://nvd.nist.gov/vuln/detail/CVE-2026-26007).

## [1.0.4] - 2026-02-13

### Security

- Update dependencies to mitigate [CVE-2026-25639](https://nvd.nist.gov/vuln/detail/CVE-2026-25639) and [CVE-2026-25990](https://avd.aquasec.com/nvd/cve-2026-25990).

## [1.0.3] - 2026-02-09

### Security

- Update dependencies to mitigate [CVE-2026-25547](https://nvd.nist.gov/vuln/detail/CVE-2026-25547) and [CVE-2026-0775](https://nvd.nist.gov/vuln/detail/CVE-2026-0775).

## [1.0.2] - 2026-02-05

### Security

- Update dependencies to mitigate [CVE-2025-61726](https://nvd.nist.gov/vuln/detail/cve-2025-61726) , [CVE-2026-0994](https://nvd.nist.gov/vuln/detail/CVE-2026-0994) and [CVE-2026-25128](https://nvd.nist.gov/vuln/detail/CVE-2026-25128)

### Fixed

- Optimize GetAssetUrl Lambda function memory for new AWS account quota
- Date pickers being disabled in non-PST timezones in race creation form ([#6](https://github.com/aws-solutions/deepracer-on-aws/issues/6) - Issue 2 and 3, [PR #7](https://github.com/aws-solutions/deepracer-on-aws/pull/7)) - contributed by ([@larsll](https://github.com/larsll))

## [1.0.1] - 2026-02-02

### Security

- Update dependencies to mitigate [CVE-2025-15284](https://nvd.nist.gov/vuln/detail/CVE-2025-15284) and [CVE-2025-68429](https://nvd.nist.gov/vuln/detail/CVE-2025-68429)

### Fixed

- Hardcoded Pacific timezone on race creation page to be dynamic (#6 - Issue 1)

## [1.0.0] - 2026-01-26

### Added

Initial Implementation
