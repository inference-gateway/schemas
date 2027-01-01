# Changelog

All notable changes to this project are documented in this file. See
[Conventional Commits](https://www.conventionalcommits.org) for commit guidelines.

## [1.22.0](https://github.com/inference-gateway/schemas/compare/v1.21.0...v1.22.0) (2027-01-01)

### Features

* **openapi:** accept none, xhigh and max as reasoning effort ([#402](https://github.com/inference-gateway/schemas/issues/402)) ([d7ce4f1](https://github.com/inference-gateway/schemas/commit/d7ce4f1c6aaebb304da2ea92feebf96773d7d5c4)), references [inference-gateway/inference-gateway#1042](https://github.com/inference-gateway/inference-gateway/issues/1042)

## [1.21.0](https://github.com/inference-gateway/schemas/compare/v1.20.0...v1.21.0) (2026-12-31)

### Features

* **openapi:** add nexroute provider ([#401](https://github.com/inference-gateway/schemas/issues/401)) ([f00fd98](https://github.com/inference-gateway/schemas/commit/f00fd98d60d292c4b35d7ea72b3537f383cb0f6d))

## [1.20.0](https://github.com/inference-gateway/schemas/compare/v1.19.0...v1.20.0) (2026-12-29)

### Features

* **openapi:** add martllm provider ([#400](https://github.com/inference-gateway/schemas/issues/400)) ([e556a63](https://github.com/inference-gateway/schemas/commit/e556a63c4588fa0e9c762623455e0b5aba6d28c5))

### Misc

* **deps:** bump actions/create-github-app-token ([#398](https://github.com/inference-gateway/schemas/issues/398)) ([b06c968](https://github.com/inference-gateway/schemas/commit/b06c968ff8ff0e8706f442bbc23eccdfce0afb42))
* **deps:** bump the npm group with 5 updates ([#399](https://github.com/inference-gateway/schemas/issues/399)) ([7999930](https://github.com/inference-gateway/schemas/commit/7999930c5159276fe35cfb082095ca7263609465))

## [1.19.0](https://github.com/inference-gateway/schemas/compare/v1.18.0...v1.19.0) (2026-12-27)

### Features

* **openapi:** add greenpt provider ([#397](https://github.com/inference-gateway/schemas/issues/397)) ([226836e](https://github.com/inference-gateway/schemas/commit/226836e1091be7921296ad0b9d5f81c592d42f5f)), closes [#396](https://github.com/inference-gateway/schemas/issues/396)

### Documentation

* list mcp, adk openapi and infer-action consumers ([#389](https://github.com/inference-gateway/schemas/issues/389)) ([c1d1ccf](https://github.com/inference-gateway/schemas/commit/c1d1ccf945fbdd39d830aede6aac3e684ff4ba29))
* **openapi:** align examples with gateway ids, env var and errors ([#391](https://github.com/inference-gateway/schemas/issues/391)) ([45cf510](https://github.com/inference-gateway/schemas/commit/45cf510b7ebc144522f2fea9472b57698ba84d40)), closes [#386](https://github.com/inference-gateway/schemas/issues/386)
* **readme:** add schema pinning and sync workflow examples ([#390](https://github.com/inference-gateway/schemas/issues/390)) ([ec4865c](https://github.com/inference-gateway/schemas/commit/ec4865cb1e949bd8e34af06d621d2e0f314720ee))
* **readme:** list mirrored a2a.proto and hand-written a2a sources ([#388](https://github.com/inference-gateway/schemas/issues/388)) ([d746d58](https://github.com/inference-gateway/schemas/commit/d746d586aa934e7e510e5bfc7915a5e8b89f0c6c)), closes [#385](https://github.com/inference-gateway/schemas/issues/385)

### Misc

* **deps-dev:** bump the npm group with 5 updates ([#394](https://github.com/inference-gateway/schemas/issues/394)) ([cfe07af](https://github.com/inference-gateway/schemas/commit/cfe07afe8bc3454e02a4dd756949ff4093c40f4e))
* **deps:** bump peter-evans/create-pull-request ([#393](https://github.com/inference-gateway/schemas/issues/393)) ([321fb79](https://github.com/inference-gateway/schemas/commit/321fb791218fada9ff917e3f7e48e62c93abb62f))
* **deps:** bump the npm group with 2 updates ([#392](https://github.com/inference-gateway/schemas/issues/392)) ([3ea01b6](https://github.com/inference-gateway/schemas/commit/3ea01b6e03099913f32fb3c5c9bcba813f8a63af))

### Continuous Integration

* set up orchestrators from repos.yaml ([#395](https://github.com/inference-gateway/schemas/issues/395)) ([670f70a](https://github.com/inference-gateway/schemas/commit/670f70a10ce5433c147a9028b507d89f8dc08a81))

## [1.18.0](https://github.com/inference-gateway/schemas/compare/v1.17.1...v1.18.0) (2026-12-07)

### Features

* **openapi:** add telemetry_metrics_host to config ([#383](https://github.com/inference-gateway/schemas/issues/383)) ([7dd4bbb](https://github.com/inference-gateway/schemas/commit/7dd4bbb22bac2b0ed88305f62a37b4c3d4af85d0)), closes [#378](https://github.com/inference-gateway/schemas/issues/378), references [inference-gateway/inference-gateway#1000](https://github.com/inference-gateway/inference-gateway/issues/1000)

### Bug Fixes

* **a2a:** validate a2a_ref and shell-quote schema ref urls ([#382](https://github.com/inference-gateway/schemas/issues/382)) ([aa418b2](https://github.com/inference-gateway/schemas/commit/aa418b2939f3db8c0de761aeb7a13895999e2d2b))

### Misc

* **deps-dev:** bump prettier from 3.10.1 to 3.10.2 in the npm group ([#380](https://github.com/inference-gateway/schemas/issues/380)) ([11f4c73](https://github.com/inference-gateway/schemas/commit/11f4c734b7d5ed3acb2faac0e01e324c67eb39ea))
* **deps:** bump actions/setup-node ([#379](https://github.com/inference-gateway/schemas/issues/379)) ([323a276](https://github.com/inference-gateway/schemas/commit/323a276ee35160a70007751394db9b971cd74831))

### Continuous Integration

* **workflows:** scope app tokens to least privilege ([#381](https://github.com/inference-gateway/schemas/issues/381)) ([6433dc7](https://github.com/inference-gateway/schemas/commit/6433dc726184c4d45e4a25d7bd8abf7df3266274))

## [1.17.1](https://github.com/inference-gateway/schemas/compare/v1.17.0...v1.17.1) (2026-12-06)

### Improvements

* **a2a:** fail instead of warn on unmatched required fields ([#373](https://github.com/inference-gateway/schemas/issues/373)) ([bb1e8fa](https://github.com/inference-gateway/schemas/commit/bb1e8faeeca9eae2615b19064dd78da383774445)), closes [#364](https://github.com/inference-gateway/schemas/issues/364)
* **a2a:** make parse-proto-required a pure parser with fixtures ([#374](https://github.com/inference-gateway/schemas/issues/374)) ([5f497d2](https://github.com/inference-gateway/schemas/commit/5f497d21632f2088b4ca83b0ec4224e1bc932503)), closes [#365](https://github.com/inference-gateway/schemas/issues/365)
* **deps:** run openapi lint with locked spectral-cli 6.17.1 ([#371](https://github.com/inference-gateway/schemas/issues/371)) ([74190a0](https://github.com/inference-gateway/schemas/commit/74190a02a324a369911138a23cf1ef8cb17e485a)), closes [#367](https://github.com/inference-gateway/schemas/issues/367)
* **openapi:** mark model include-only fields x-omitempty ([#369](https://github.com/inference-gateway/schemas/issues/369)) ([3f11394](https://github.com/inference-gateway/schemas/commit/3f1139470bb0660e61f3a1d647986141948436b2))
* **scripts:** share a2a schema read/write and yaml no-wrap dump ([#370](https://github.com/inference-gateway/schemas/issues/370)) ([8437273](https://github.com/inference-gateway/schemas/commit/8437273a23dafc78a478ef921334bf68b5d2ac96))

### Misc

* **deps:** bump flox dependencies to latest ([#362](https://github.com/inference-gateway/schemas/issues/362)) ([f137464](https://github.com/inference-gateway/schemas/commit/f137464a37f4de14b70e84bd0052ededfd827887))

### Continuous Integration

* **sync:** bump task to 3.55.0 in the schema sync workflows ([#372](https://github.com/inference-gateway/schemas/issues/372)) ([1a43b05](https://github.com/inference-gateway/schemas/commit/1a43b050c6a97a85b284b97cde8d1b22a7c7296b)), closes [#366](https://github.com/inference-gateway/schemas/issues/366)

## [1.17.0](https://github.com/inference-gateway/schemas/compare/v1.16.0...v1.17.0) (2026-12-05)

### Features

* **openapi:** add modality filters to get /models and the local provider for built-in engines ([#361](https://github.com/inference-gateway/schemas/issues/361)) ([e0d6560](https://github.com/inference-gateway/schemas/commit/e0d6560efafbeb1c745295c4cf3bee4712db8748))

## [1.16.0](https://github.com/inference-gateway/schemas/compare/v1.15.1...v1.16.0) (2026-12-05)

### Features

* **openapi:** add /audio/transcriptions operation mirroring the OpenAI API ([#359](https://github.com/inference-gateway/schemas/issues/359)) ([f7787f8](https://github.com/inference-gateway/schemas/commit/f7787f87299df6c01d4d3f57c2aa1354e63bfa53))

## [1.15.1](https://github.com/inference-gateway/schemas/compare/v1.15.0...v1.15.1) (2026-12-04)

### Improvements

* **ci:** run release with the package.json toolchain ([#354](https://github.com/inference-gateway/schemas/issues/354)) ([dc9b6bb](https://github.com/inference-gateway/schemas/commit/dc9b6bb135e36d88b67e71b1975333aecd7b12fa))
* **scripts:** share one schema walker in process-bundle ([#353](https://github.com/inference-gateway/schemas/issues/353)) ([192ccca](https://github.com/inference-gateway/schemas/commit/192ccca734dd55c0502b6ab7455cd8e740eed7dd))

### Documentation

* **openapi:** describe the pinned llama-tts binary for auto download ([#357](https://github.com/inference-gateway/schemas/issues/357)) ([40c4f7a](https://github.com/inference-gateway/schemas/commit/40c4f7a16f4df769c4304cfbc6f7a5e8ac70f043)), closes [#350](https://github.com/inference-gateway/schemas/issues/350)
* **openapi:** document the /proxy request header allow-list ([#358](https://github.com/inference-gateway/schemas/issues/358)) ([c8a63ef](https://github.com/inference-gateway/schemas/commit/c8a63ef0419c8022abe49eec811db8b0c0e3bd30))

### Misc

* **deps-dev:** bump markdownlint-cli ([#348](https://github.com/inference-gateway/schemas/issues/348)) ([4e4281f](https://github.com/inference-gateway/schemas/commit/4e4281fa4856b9364e31abb3d71af669cde8d120))

### Continuous Integration

* **sync:** add sync prs to the roadmap 2026 board via a shared action ([#355](https://github.com/inference-gateway/schemas/issues/355)) ([ef8be35](https://github.com/inference-gateway/schemas/commit/ef8be359aa97d5cf965e3a430a9f519c3ffd2b3f)), closes [#344](https://github.com/inference-gateway/schemas/issues/344)
* **sync:** bump a2a sync go, task and buf pins ([#356](https://github.com/inference-gateway/schemas/issues/356)) ([0c3324b](https://github.com/inference-gateway/schemas/commit/0c3324bb24307ab10b51a1e11f19c7badf0b6dbd))
* **sync:** use read-only token and non-persisted credentials ([#352](https://github.com/inference-gateway/schemas/issues/352)) ([5e86490](https://github.com/inference-gateway/schemas/commit/5e8649025105771fa981a3a0402325f4f0fbc5d4))
* **sync:** verify sync tooling downloads and pin the MCP schema ref ([#351](https://github.com/inference-gateway/schemas/issues/351)) ([ed8dc6e](https://github.com/inference-gateway/schemas/commit/ed8dc6e32cde9f8141bd77392a1e88bf6f9bc117))

## [1.15.0](https://github.com/inference-gateway/schemas/compare/v1.14.1...v1.15.0) (2026-11-29)

### Features

* **openapi:** add telemetry_team_from_claim setting ([#340](https://github.com/inference-gateway/schemas/issues/340)) ([68be535](https://github.com/inference-gateway/schemas/commit/68be5353f9fc8193936ae55aeae586f8d287ddfd)), references [inference-gateway/inference-gateway#953](https://github.com/inference-gateway/inference-gateway/issues/953) [inference-gateway/inference-gateway#952](https://github.com/inference-gateway/inference-gateway/issues/952)

### Improvements

* apply code readability guidelines ([#335](https://github.com/inference-gateway/schemas/issues/335)) ([9d18661](https://github.com/inference-gateway/schemas/commit/9d1866132f16f2c9e4c63d82531f16eb249fcee6))

### Documentation

* **agents:** add code readability guidelines ([#333](https://github.com/inference-gateway/schemas/issues/333)) ([60bcb53](https://github.com/inference-gateway/schemas/commit/60bcb53fcd74e8f7e06f2c2da3acd6537de0ca6c))
* **agents:** document the sync downstream orchestrator and format task ([#337](https://github.com/inference-gateway/schemas/issues/337)) ([c9a0488](https://github.com/inference-gateway/schemas/commit/c9a04884f898eaaac3d7bd31c7c30ed1aac46c89))

### Misc

* **deps-dev:** bump semantic-release ([#339](https://github.com/inference-gateway/schemas/issues/339)) ([b551fe1](https://github.com/inference-gateway/schemas/commit/b551fe178ab8256b753e6ec4deff212ee15d6810))
* **deps:** bump the github-actions group with 2 updates ([#338](https://github.com/inference-gateway/schemas/issues/338)) ([d77d625](https://github.com/inference-gateway/schemas/commit/d77d625b989831ca9ca84a4770597ca5ccfc7a1d))

### Continuous Integration

* set up orchestrators from repos.yaml ([#336](https://github.com/inference-gateway/schemas/issues/336)) ([88d5d11](https://github.com/inference-gateway/schemas/commit/88d5d1165d46a4d362f89c4d17be739d38146ed2))

## [1.14.1](https://github.com/inference-gateway/schemas/compare/v1.14.0...v1.14.1) (2026-11-17)

### Bug Fixes

* **openapi:** accept standard openai chat stream chunks ([#331](https://github.com/inference-gateway/schemas/issues/331)) ([1acca7c](https://github.com/inference-gateway/schemas/commit/1acca7ce071b7962d8036ac5a03a3662e27c75de)), closes [#328](https://github.com/inference-gateway/schemas/issues/328)
* **openapi:** make messages stop_reason nullable ([#329](https://github.com/inference-gateway/schemas/issues/329)) ([2d6d8cf](https://github.com/inference-gateway/schemas/commit/2d6d8cfb510aaddfd1ef13803b1373a06510c8bb))

### Misc

* **deps-dev:** bump the npm group with 2 updates ([#324](https://github.com/inference-gateway/schemas/issues/324)) ([200d83b](https://github.com/inference-gateway/schemas/commit/200d83be77d31f8e6171581852c465d090bae84f))
* **deps:** bump flox dependencies to latest ([#321](https://github.com/inference-gateway/schemas/issues/321)) ([6d1b3b3](https://github.com/inference-gateway/schemas/commit/6d1b3b3d3b8a569f8f1ba273c7a4e06506f7ade0))
* **deps:** bump flox dependencies to latest ([#322](https://github.com/inference-gateway/schemas/issues/322)) ([d353937](https://github.com/inference-gateway/schemas/commit/d3539371e2c942e69c96f7ede455715a3170ceab))
* **deps:** bump peter-evans/create-pull-request ([#325](https://github.com/inference-gateway/schemas/issues/325)) ([1138814](https://github.com/inference-gateway/schemas/commit/1138814d0ec34e52260a4c64fd15df34dc55e84d))

### Continuous Integration

* align Dependabot schedule and grouping ([#323](https://github.com/inference-gateway/schemas/issues/323)) ([c0c6aa0](https://github.com/inference-gateway/schemas/commit/c0c6aa0c0ef457889c5198315321acd68c5cfc25))
* set up orchestrators from repos.yaml ([#326](https://github.com/inference-gateway/schemas/issues/326)) ([f4c438d](https://github.com/inference-gateway/schemas/commit/f4c438db93b0018a3d21afd937f13cdfc20a9a1d))

## [1.14.0](https://github.com/inference-gateway/schemas/compare/v1.13.2...v1.14.0) (2026-11-14)

### Features

* **openapi:** add a video input to the videos api for dubbing ([#320](https://github.com/inference-gateway/schemas/issues/320)) ([b846913](https://github.com/inference-gateway/schemas/commit/b846913eaed9c236dd7976ce2a526d7411b166b6))

## [1.13.2](https://github.com/inference-gateway/schemas/compare/v1.13.1...v1.13.2) (2026-11-14)

### Bug Fixes

* **openapi:** pin the generated names of the sfx output enum ([#319](https://github.com/inference-gateway/schemas/issues/319)) ([8aab087](https://github.com/inference-gateway/schemas/commit/8aab08739887a250b05c199eddff4c0a70bf3430))

## [1.13.1](https://github.com/inference-gateway/schemas/compare/v1.13.0...v1.13.1) (2026-11-14)

### Improvements

* **openapi:** fold video-to-sfx into CreateSFXRequest as an optional video input ([#318](https://github.com/inference-gateway/schemas/issues/318)) ([26f7d23](https://github.com/inference-gateway/schemas/commit/26f7d23f1e16af2ae6a5d3871fe42ddaac73cf44))

## [1.13.0](https://github.com/inference-gateway/schemas/compare/v1.12.0...v1.13.0) (2026-11-14)

### Features

* **openapi:** add the elevenlabs image edit endpoints ([#313](https://github.com/inference-gateway/schemas/issues/313)) ([0c8604d](https://github.com/inference-gateway/schemas/commit/0c8604d8649d572feb14628c6642d47b4f9a341c)), closes [#312](https://github.com/inference-gateway/schemas/issues/312)
* **openapi:** score a video on the sfx endpoint ([#314](https://github.com/inference-gateway/schemas/issues/314)) ([915bc38](https://github.com/inference-gateway/schemas/commit/915bc3868a2404d48f4a674be00194f4da532635))

## [1.12.0](https://github.com/inference-gateway/schemas/compare/v1.11.0...v1.12.0) (2026-11-13)

### Features

* **openapi:** add the elevenlabs voice endpoints for cloning from a reference sample ([#311](https://github.com/inference-gateway/schemas/issues/311)) ([b1be1bd](https://github.com/inference-gateway/schemas/commit/b1be1bdd2abb60b989cacde2202c99119a396828))

### Misc

* **deps:** bump peter-evans/create-pull-request ([#310](https://github.com/inference-gateway/schemas/issues/310)) ([a808dde](https://github.com/inference-gateway/schemas/commit/a808ddef84fe7c128d489a9947168562177a2ae7))

## [1.11.0](https://github.com/inference-gateway/schemas/compare/v1.10.1...v1.11.0) (2026-11-11)

### Features

* **openapi:** add mirelo provider for sfx generation ([#308](https://github.com/inference-gateway/schemas/issues/308)) ([f0f8b98](https://github.com/inference-gateway/schemas/commit/f0f8b98f502ec59a460ddf375b4e0173afdd8a59)), closes [#307](https://github.com/inference-gateway/schemas/issues/307)

### Misc

* **deps:** bump claude-code 2.1.308 -> 2.1.318 ([#306](https://github.com/inference-gateway/schemas/issues/306)) ([f1cb263](https://github.com/inference-gateway/schemas/commit/f1cb26321465a5d83e7c32f6226bbc18b56dc3d0))

## [1.10.1](https://github.com/inference-gateway/schemas/compare/v1.10.0...v1.10.1) (2026-11-10)

### Misc

* **a2a:** sync A2A schema ([#304](https://github.com/inference-gateway/schemas/issues/304)) ([4f39d77](https://github.com/inference-gateway/schemas/commit/4f39d77c3e4da2281ecbc6ed0979a453744053cf))
* **mcp:** sync MCP schema ([#305](https://github.com/inference-gateway/schemas/issues/305)) ([df76f9c](https://github.com/inference-gateway/schemas/commit/df76f9cf9e1545d0633acb94344aeb1426e9c780))

## [1.10.0](https://github.com/inference-gateway/schemas/compare/v1.9.0...v1.10.0) (2026-11-03)

### Features

* **openapi:** add the systemone decisions endpoint to ollama, ollama_cloud and llamacpp ([#303](https://github.com/inference-gateway/schemas/issues/303)) ([41fd78d](https://github.com/inference-gateway/schemas/commit/41fd78df8e611c172edc9f53da6489a9de5eec4f))

## [1.9.0](https://github.com/inference-gateway/schemas/compare/v1.8.0...v1.9.0) (2026-11-03)

### Features

* **openapi:** add the DECISIONS_ENABLED config flag ([#302](https://github.com/inference-gateway/schemas/issues/302)) ([6a75a69](https://github.com/inference-gateway/schemas/commit/6a75a69a0f68316246c3194243ba5512ca278d9a))

## [1.8.0](https://github.com/inference-gateway/schemas/compare/v1.7.0...v1.8.0) (2026-11-03)

### Features

* **openapi:** add the decisions output modality ([#301](https://github.com/inference-gateway/schemas/issues/301)) ([2cfdb42](https://github.com/inference-gateway/schemas/commit/2cfdb42c311b9ba6356c3f75a44b3a0dda6d7e3f))

### Misc

* **release:** 1.8.0 [skip ci] ([8017132](https://github.com/inference-gateway/schemas/commit/8017132e86d06661645650f995e0de8fabbcadff))
* **revert:** remove 1.8.0 entry from CHANGELOG ([68f26b0](https://github.com/inference-gateway/schemas/commit/68f26b0f668d93428993e7a1883b043aad31217c))

## [1.7.0](https://github.com/inference-gateway/schemas/compare/v1.6.0...v1.7.0) (2026-11-03)

### Features

* **openapi:** add the decisions api ([#299](https://github.com/inference-gateway/schemas/issues/299)) ([7c2c0cb](https://github.com/inference-gateway/schemas/commit/7c2c0cb8f4de3336d2cf440c966ceb6ccda52448))

## [1.6.0](https://github.com/inference-gateway/schemas/compare/v1.5.0...v1.6.0) (2026-11-01)

### Features

* **openapi:** add mutual tls config settings ([#297](https://github.com/inference-gateway/schemas/issues/297)) ([5442387](https://github.com/inference-gateway/schemas/commit/5442387de8ef1f359e87f5d1e576e01ee9ed8947)), closes [#296](https://github.com/inference-gateway/schemas/issues/296)

### Misc

* **deps-dev:** bump markdownlint-cli ([#295](https://github.com/inference-gateway/schemas/issues/295)) ([45dcdb5](https://github.com/inference-gateway/schemas/commit/45dcdb57682522f8bd28d54a30ca8e1da9e8a0c7))
* **deps:** bump claude-code 2.1.296 -> 2.1.308 ([#294](https://github.com/inference-gateway/schemas/issues/294)) ([b0aaf8b](https://github.com/inference-gateway/schemas/commit/b0aaf8b7c2b126fd29bd8450038276c38d07adc3))
* **deps:** bump js-yaml from 5.4.3 to 5.5.0 in the npm group ([#293](https://github.com/inference-gateway/schemas/issues/293)) ([b3c222f](https://github.com/inference-gateway/schemas/commit/b3c222fc2d836041507d347f32ae3790f702cbe5))

## [1.5.0](https://github.com/inference-gateway/schemas/compare/v1.4.1...v1.5.0) (2026-10-21)

### Features

* **openapi:** restore WebWright provider ([#292](https://github.com/inference-gateway/schemas/issues/292)) ([955185e](https://github.com/inference-gateway/schemas/commit/955185e30b39c1a674a4d5a9c48694f19c9527a6))

## [1.4.1](https://github.com/inference-gateway/schemas/compare/v1.4.0...v1.4.1) (2026-10-20)

### Continuous Integration

* **release:** cut a patch release for revert, style, test and build commits ([9f3d880](https://github.com/inference-gateway/schemas/commit/9f3d88035cae7b9a1c65bc57df7d0cc10ff27928))

### Reverts

* **openapi:** remove WebWright provider ([2d72c92](https://github.com/inference-gateway/schemas/commit/2d72c920d3c04cbdf1a4b3b071b517eaf3695f9b))

## [1.4.0](https://github.com/inference-gateway/schemas/compare/v1.3.0...v1.4.0) (2026-10-20)

### Features

* **openapi:** add deprecated to the models include enum ([#290](https://github.com/inference-gateway/schemas/issues/290)) ([614a885](https://github.com/inference-gateway/schemas/commit/614a8852dd9802a5e201e327f364160b73ca1418)), references [inference-gateway/inference-gateway#793](https://github.com/inference-gateway/inference-gateway/issues/793)

### Misc

* **deps:** bump claude-code 2.1.289 -> 2.1.296 ([#288](https://github.com/inference-gateway/schemas/issues/288)) ([e115ee8](https://github.com/inference-gateway/schemas/commit/e115ee8c983261f2fc526429ab8ee1807d8c4af2))
* **deps:** bump infer CLI v0.226.0 -> v0.231.1 ([#289](https://github.com/inference-gateway/schemas/issues/289)) ([21f3f1d](https://github.com/inference-gateway/schemas/commit/21f3f1d2bcb0f5bd8b4951f1930e83e9b4dd42d9))

## [1.3.0](https://github.com/inference-gateway/schemas/compare/v1.2.2...v1.3.0) (2026-10-19)

### Features

* **openapi:** add WebWright provider ([#287](https://github.com/inference-gateway/schemas/issues/287)) ([afe2156](https://github.com/inference-gateway/schemas/commit/afe21569ca7c9205d689cc29d47f20955b24efa9))

### Misc

* **deps:** bump the github-actions group with 2 updates ([#285](https://github.com/inference-gateway/schemas/issues/285)) ([81e8664](https://github.com/inference-gateway/schemas/commit/81e8664e229ade3d21764161ac1777823479d975))
* **deps:** bump the npm group with 3 updates ([#286](https://github.com/inference-gateway/schemas/issues/286)) ([e62bc2c](https://github.com/inference-gateway/schemas/commit/e62bc2c9858a8cb89363e8822c51b79e0ec483f7))

## [1.2.2](https://github.com/inference-gateway/schemas/compare/v1.2.1...v1.2.2) (2026-10-10)

### Documentation

* **openapi:** drop unused CLIENT_TIMEOUT, fix two descriptions ([#284](https://github.com/inference-gateway/schemas/issues/284)) ([3d5613b](https://github.com/inference-gateway/schemas/commit/3d5613bd9d840c4a95019cb86647a2ef81afe6a9))

### Misc

* **deps:** bump claude-code 2.1.285 -> 2.1.289 ([#281](https://github.com/inference-gateway/schemas/issues/281)) ([e6533f3](https://github.com/inference-gateway/schemas/commit/e6533f35c7ac7f8276ceae09357c737f91413485))
* **deps:** bump infer CLI v0.221.1 -> v0.226.0 ([#282](https://github.com/inference-gateway/schemas/issues/282)) ([fdea2cf](https://github.com/inference-gateway/schemas/commit/fdea2cfee19c9d42a1c6b6ed0257b94757f15fad))

## [1.2.1](https://github.com/inference-gateway/schemas/compare/v1.2.0...v1.2.1) (2026-10-04)

### Documentation

* **a2a:** add the usage extension spec ([#279](https://github.com/inference-gateway/schemas/issues/279)) ([6259804](https://github.com/inference-gateway/schemas/commit/62598041606f8dff85db7ec2d34f76c8c73a2b5a)), references [inference-gateway/cli#1526](https://github.com/inference-gateway/cli/issues/1526)
* **agents:** add code readability guidelines ([#278](https://github.com/inference-gateway/schemas/issues/278)) ([234976e](https://github.com/inference-gateway/schemas/commit/234976e96f408dfef1cfff2eb40a08508e406fe8))
* list adk consumers and drop stale [#249](https://github.com/inference-gateway/schemas/issues/249) note ([#276](https://github.com/inference-gateway/schemas/issues/276)) ([e1d673a](https://github.com/inference-gateway/schemas/commit/e1d673a05263bf022a41dbafb4769b626e6d2837))
* **openapi:** fix two x-config descriptions ([#275](https://github.com/inference-gateway/schemas/issues/275)) ([f2bcc51](https://github.com/inference-gateway/schemas/commit/f2bcc5191be9209b3d818e2bdc69e8e12a64b5f2))
* replace semicolons with hyphens ([#277](https://github.com/inference-gateway/schemas/issues/277)) ([d3d3a9e](https://github.com/inference-gateway/schemas/commit/d3d3a9e7e4c854e44db3dd77318a788503ab4c0c))

### Continuous Integration

* **release:** cut a patch release for docs commits ([#280](https://github.com/inference-gateway/schemas/issues/280)) ([960fde5](https://github.com/inference-gateway/schemas/commit/960fde5c88619adc464535abd7d579a941a38e2d))

## [1.2.0](https://github.com/inference-gateway/schemas/compare/v1.1.0...v1.2.0) (2026-10-03)

### Features

* **openapi:** add a2a config section ([#272](https://github.com/inference-gateway/schemas/issues/272)) ([8d2a3c9](https://github.com/inference-gateway/schemas/commit/8d2a3c93f5ba141b37f42964b8c6e2cf906f5f3c))

## [1.1.0](https://github.com/inference-gateway/schemas/compare/v1.0.1...v1.1.0) (2026-10-03)

### Features

* **a2a:** model the json-rpc binding in a hand-written proto and pin the official proto sync ([#271](https://github.com/inference-gateway/schemas/issues/271)) ([d2db792](https://github.com/inference-gateway/schemas/commit/d2db792ed2deaacdbad2f8fcadef9351ad58d9e7)), references [inference-gateway/adk#341](https://github.com/inference-gateway/adk/issues/341)

### Misc

* **deps:** bump claude-code 2.1.283 -> 2.1.285 ([#270](https://github.com/inference-gateway/schemas/issues/270)) ([48beb2a](https://github.com/inference-gateway/schemas/commit/48beb2aca21dcfee4faab80a99b4c21008229960))

## [1.0.1](https://github.com/inference-gateway/schemas/compare/v1.0.0...v1.0.1) (2026-10-01)

### Continuous Integration

* **sync-downstream:** fan out to the a2a consumers ([#269](https://github.com/inference-gateway/schemas/issues/269)) ([db806f5](https://github.com/inference-gateway/schemas/commit/db806f58ab39f829d965b0646d949a6afe836f41))

## [1.0.0](https://github.com/inference-gateway/schemas/compare/v0.34.4...v1.0.0) (2026-10-01)

### ⚠ BREAKING CHANGES

* **a2a:** package a2a.v1 becomes lf.a2a.v1, TASK_STATE_CANCELLED
  becomes TASK_STATE_CANCELED, AgentCard drops url/preferred_transport/
  additional_interfaces and renames security to security_requirements,
  FilePart/DataPart/PushNotificationConfig are removed, and the push
  notification config RPCs are renamed.

  Co-authored-by: inference-gateway-maintainer[bot] <246577062+inference-gateway-maintainer[bot]@users.noreply.github.com>

### Improvements

* **a2a:** sync proto with upstream v1.0.1 ([#261](https://github.com/inference-gateway/schemas/issues/261)) ([01461a6](https://github.com/inference-gateway/schemas/commit/01461a6191dadf8dd4b402430969b79acc2fc2fb))

### Misc

* **deps-dev:** bump the npm group with 2 updates ([#267](https://github.com/inference-gateway/schemas/issues/267)) ([32e1918](https://github.com/inference-gateway/schemas/commit/32e191863035bb64973ac2e2d2087ffda8a64e37))
* **deps:** bump infer CLI v0.218.0 -> v0.221.1 ([#268](https://github.com/inference-gateway/schemas/issues/268)) ([3acacc7](https://github.com/inference-gateway/schemas/commit/3acacc7b5467d18aa129ca97bff1de571402c6c9))

## [0.34.4](https://github.com/inference-gateway/schemas/compare/v0.34.3...v0.34.4) (2026-09-30)

### Improvements

* **openapi:** default zai to coding plan base url ([#265](https://github.com/inference-gateway/schemas/issues/265)) ([96ecc34](https://github.com/inference-gateway/schemas/commit/96ecc345a74a42e56bf703208b8e8d07892fd1fa))

### Documentation

* **agents:** add code readability guidelines ([#258](https://github.com/inference-gateway/schemas/issues/258)) ([25f2d26](https://github.com/inference-gateway/schemas/commit/25f2d26bfe139304ff0a4ed8f3d8f5fc611188a7))
* **agents:** add code readability guidelines ([#259](https://github.com/inference-gateway/schemas/issues/259)) ([4aef961](https://github.com/inference-gateway/schemas/commit/4aef9613a2320cec55191b612f51c7cb68f73a4b))

### Misc

* **deps:** bump claude-code 2.1.280 -> 2.1.283 ([#262](https://github.com/inference-gateway/schemas/issues/262)) ([a8028a9](https://github.com/inference-gateway/schemas/commit/a8028a9377454e2b41293e9cee45d358aaa19b13))
* **deps:** bump infer CLI v0.208.0 -> v0.218.0 ([#263](https://github.com/inference-gateway/schemas/issues/263)) ([9617217](https://github.com/inference-gateway/schemas/commit/9617217923f5dc5322623f10b40a689e78ee997d))

## [0.34.3](https://github.com/inference-gateway/schemas/compare/v0.34.2...v0.34.3) (2026-09-26)

### Bug Fixes

* **a2a:** derive required arrays from proto annotations ([#255](https://github.com/inference-gateway/schemas/issues/255)) ([24caa16](https://github.com/inference-gateway/schemas/commit/24caa16eb92a5b0f64006c8a0da3eb2669af9aa6))

### Documentation

* align agent guides with actual repo state ([#257](https://github.com/inference-gateway/schemas/issues/257)) ([c68ee84](https://github.com/inference-gateway/schemas/commit/c68ee843f47e20801551710b07786b266d7dde7a))
* correct a2a sync and pipeline descriptions ([#253](https://github.com/inference-gateway/schemas/issues/253)) ([b9c7bc7](https://github.com/inference-gateway/schemas/commit/b9c7bc72e0d0e6ed7fd5cd359c9eb9de62c098f4))
* correct release rules, release:dry usage and dead link ([#254](https://github.com/inference-gateway/schemas/issues/254)) ([713e5bb](https://github.com/inference-gateway/schemas/commit/713e5bbc54254aea623e4ead458ea5c4cec875e2))

### Misc

* **deps:** bump claude-code 2.1.278 -> 2.1.280 ([#247](https://github.com/inference-gateway/schemas/issues/247)) ([c72bb24](https://github.com/inference-gateway/schemas/commit/c72bb24a63e22be99b340c94c1c9a3ba1b0ef37e))
* **deps:** bump infer CLI v0.205.3 -> v0.208.0 ([#248](https://github.com/inference-gateway/schemas/issues/248)) ([9888701](https://github.com/inference-gateway/schemas/commit/9888701a9735972e3713bac9b2b14b7729edf540))

## [0.34.2](https://github.com/inference-gateway/schemas/compare/v0.34.1...v0.34.2) (2026-09-25)

### Improvements

* **openapi:** remove /v1/mcp/tools in favour of tools/list ([#246](https://github.com/inference-gateway/schemas/issues/246)) ([f02b408](https://github.com/inference-gateway/schemas/commit/f02b4086cb1f3833c4c5fc8ab22172b2346472f4))

### Reverts

* **openapi:** restore /v1 prefix on otlp metrics push ([#245](https://github.com/inference-gateway/schemas/issues/245)) ([b80e728](https://github.com/inference-gateway/schemas/commit/b80e728641484806ef4df72d8cf3fbe9bb4faeac)), closes [#244](https://github.com/inference-gateway/schemas/issues/244)

## [0.34.1](https://github.com/inference-gateway/schemas/compare/v0.34.0...v0.34.1) (2026-09-25)

### Improvements

* **openapi:** move metrics push to POST /metrics ([#243](https://github.com/inference-gateway/schemas/issues/243)) ([866181b](https://github.com/inference-gateway/schemas/commit/866181b1b028449b2b4587702621dba28230b768))

## [0.34.0](https://github.com/inference-gateway/schemas/compare/v0.33.1...v0.34.0) (2026-09-25)

### Features

* **openapi:** add rfc 9728 metadata path and mcp_resource_url ([#239](https://github.com/inference-gateway/schemas/issues/239)) ([a23ee68](https://github.com/inference-gateway/schemas/commit/a23ee689a09a301fccf05a2232a502a85058f8ad))

### Documentation

* **openapi:** document -32001 guardrails block code ([#238](https://github.com/inference-gateway/schemas/issues/238)) ([2e72236](https://github.com/inference-gateway/schemas/commit/2e72236e3c4663a57ff02a4373936f3739814662))

## [0.33.1](https://github.com/inference-gateway/schemas/compare/v0.33.0...v0.33.1) (2026-09-24)

### Improvements

* **openapi:** document mcp alias uniqueness rules ([#235](https://github.com/inference-gateway/schemas/issues/235)) ([9f4a081](https://github.com/inference-gateway/schemas/commit/9f4a0813626bb4ccad15831fbd983cec736dc2d8))

## [0.33.0](https://github.com/inference-gateway/schemas/compare/v0.32.0...v0.33.0) (2026-09-24)

### Features

* **openapi:** make the mcp json-rpc endpoint speak mcp 2026-07-28 only ([#234](https://github.com/inference-gateway/schemas/issues/234)) ([628b6ce](https://github.com/inference-gateway/schemas/commit/628b6ce1afd9f1ce9f347c8210e85fb83697e53e)), references [#708](https://github.com/inference-gateway/schemas/issues/708)

## [0.32.0](https://github.com/inference-gateway/schemas/compare/v0.31.2...v0.32.0) (2026-09-24)

### Features

* **openapi:** document mcp json-rpc endpoint ([#231](https://github.com/inference-gateway/schemas/issues/231)) ([f3dd4bd](https://github.com/inference-gateway/schemas/commit/f3dd4bd5376b477f0f22c83eb9a0e2de86c80a52))

## [0.31.2](https://github.com/inference-gateway/schemas/compare/v0.31.1...v0.31.2) (2026-09-24)

### Misc

* **dependabot:** change package ecosystem from npm to bun ([49ce16f](https://github.com/inference-gateway/schemas/commit/49ce16fabac80b57b35576a20ccdf095d31f278a))
* **deps-dev:** bump prettier from 3.9.6 to 3.9.8 in the npm group ([#228](https://github.com/inference-gateway/schemas/issues/228)) ([6401214](https://github.com/inference-gateway/schemas/commit/64012147036eefb1a71c08af0b787f8a98953f56))
* **deps:** bump infer CLI v0.192.0 -> v0.205.3 ([#226](https://github.com/inference-gateway/schemas/issues/226)) ([d28d3f2](https://github.com/inference-gateway/schemas/commit/d28d3f29e4e41e7b31b9bc248be3996435b031b0))
* **deps:** bump the npm group with 6 updates ([#230](https://github.com/inference-gateway/schemas/issues/230)) ([03e0b69](https://github.com/inference-gateway/schemas/commit/03e0b69c1a23f386ddd818a33216d6fde18c51d2))

### Continuous Integration

* **claude:** centralize claude.yml via reusable workflow ([#227](https://github.com/inference-gateway/schemas/issues/227)) ([5660ed4](https://github.com/inference-gateway/schemas/commit/5660ed48f58c65ee90465bf713befb307df2b7cd))

## [0.31.1](https://github.com/inference-gateway/schemas/compare/v0.31.0...v0.31.1) (2026-09-23)

### Improvements

* **openapi:** remove images variations operation ([#225](https://github.com/inference-gateway/schemas/issues/225)) ([2026f3f](https://github.com/inference-gateway/schemas/commit/2026f3f5654b7d9ecdee726f17cf7753c7f8b422))

### Misc

* **deps:** bump claude-code 2.1.266 -> 2.1.278 ([#224](https://github.com/inference-gateway/schemas/issues/224)) ([7fe00f2](https://github.com/inference-gateway/schemas/commit/7fe00f29dcc3c3011da977e9b9284390d450282e))

## [0.31.0](https://github.com/inference-gateway/schemas/compare/v0.30.3...v0.31.0) (2026-09-22)

### Features

* **openapi:** add reference_images to CreateVideoRequest ([#222](https://github.com/inference-gateway/schemas/issues/222)) ([69648e5](https://github.com/inference-gateway/schemas/commit/69648e5efd7bee783b41546a7dd1fe86642d462f))

## [0.30.3](https://github.com/inference-gateway/schemas/compare/v0.30.2...v0.30.3) (2026-09-22)

### Improvements

* **openapi:** drop wav from sfx and music formats ([#220](https://github.com/inference-gateway/schemas/issues/220)) ([e31fd55](https://github.com/inference-gateway/schemas/commit/e31fd557da340b526cbdddcd7b419f5c3ffd3f82))

## [0.30.2](https://github.com/inference-gateway/schemas/compare/v0.30.1...v0.30.2) (2026-09-22)

### Bug Fixes

* **openapi:** name the sfx endpoints field SFX in go ([#218](https://github.com/inference-gateway/schemas/issues/218)) ([6b3cfb6](https://github.com/inference-gateway/schemas/commit/6b3cfb642dffdd6d9a2cda889b75e967c59f01b7))

## [0.30.1](https://github.com/inference-gateway/schemas/compare/v0.30.0...v0.30.1) (2026-09-22)

### Bug Fixes

* **openapi:** add videos_enabled config and sfx/videos endpoints schema fields ([#217](https://github.com/inference-gateway/schemas/issues/217)) ([6caf9d2](https://github.com/inference-gateway/schemas/commit/6caf9d2d8b9e547e60e75e2fcb93182581ebac6d))

## [0.30.0](https://github.com/inference-gateway/schemas/compare/v0.29.0...v0.30.0) (2026-09-22)

### Features

* **openapi:** add post /audio/music operation ([#215](https://github.com/inference-gateway/schemas/issues/215)) ([5611765](https://github.com/inference-gateway/schemas/commit/56117652a1799de208723cbc5e67f54052e574a0))

## [0.29.0](https://github.com/inference-gateway/schemas/compare/v0.28.0...v0.29.0) (2026-09-22)

### Features

* **openapi:** add /audio/sfx text-to-sound-effect operation ([#211](https://github.com/inference-gateway/schemas/issues/211)) ([5aee709](https://github.com/inference-gateway/schemas/commit/5aee7090827e8778ec8574459c97b5dc1a51fbac))
* **openapi:** add /videos operations with audio-driven avatars ([#213](https://github.com/inference-gateway/schemas/issues/213)) ([a1e85b1](https://github.com/inference-gateway/schemas/commit/a1e85b1904bd636d33073d5967fb909fbf49a40e))
* **openapi:** add elevenlabs provider for speech ([#210](https://github.com/inference-gateway/schemas/issues/210)) ([c3c0a1e](https://github.com/inference-gateway/schemas/commit/c3c0a1e8bf61ebd3e2a1d7545794ac9a62afe990))

### Documentation

* refresh AGENTS.md to follow the agents.md standard ([#207](https://github.com/inference-gateway/schemas/issues/207)) ([45f8559](https://github.com/inference-gateway/schemas/commit/45f8559d1ff3e11d3ee777ae43a54b5926d5c8e8))

### Misc

* **deps:** bump claude-code 2.1.245 -> 2.1.266 ([#205](https://github.com/inference-gateway/schemas/issues/205)) ([b77a675](https://github.com/inference-gateway/schemas/commit/b77a6753600c460a740299efd3256438f57c2ecf))
* **deps:** bump infer CLI v0.188.0 -> v0.192.0 ([#206](https://github.com/inference-gateway/schemas/issues/206)) ([b3bbe5d](https://github.com/inference-gateway/schemas/commit/b3bbe5dc621c68139a8ea6d098757411df28c1d7))

## [0.28.0](https://github.com/inference-gateway/schemas/compare/v0.27.4...v0.28.0) (2026-09-11)

### Features

* **openapi:** sync AUTH_OIDC settings with gateway ([#204](https://github.com/inference-gateway/schemas/issues/204)) ([b97fb1c](https://github.com/inference-gateway/schemas/commit/b97fb1c07ca084400c4ffc6267c40a583da3ff67))

### Documentation

* **openapi:** fix inverted VISION_ENABLED description ([#202](https://github.com/inference-gateway/schemas/issues/202)) ([ae41932](https://github.com/inference-gateway/schemas/commit/ae4193242c69a58f7bbc059079334847d139231c))

## [0.27.4](https://github.com/inference-gateway/schemas/compare/v0.27.3...v0.27.4) (2026-09-04)

### Improvements

* **openapi:** rename ENABLE_VISION to VISION_ENABLED ([#200](https://github.com/inference-gateway/schemas/issues/200)) ([9944707](https://github.com/inference-gateway/schemas/commit/9944707946c0a7eb5c6c30699e3e380ca10f3a23))

## [0.27.3](https://github.com/inference-gateway/schemas/compare/v0.27.2...v0.27.3) (2026-09-03)

### Documentation

* correct ENABLE_VISION behavior description ([#198](https://github.com/inference-gateway/schemas/issues/198)) ([62acdbe](https://github.com/inference-gateway/schemas/commit/62acdbe560473995821bbb7dc245d3b4a2a21dc6))

### Misc

* bump go toolchain to 1.26.7 ([#197](https://github.com/inference-gateway/schemas/issues/197)) ([669a8ca](https://github.com/inference-gateway/schemas/commit/669a8ca2337ae705c4869498e2d9046152830329)), references [#196](https://github.com/inference-gateway/schemas/issues/196)

## [0.27.2](https://github.com/inference-gateway/schemas/compare/v0.27.1...v0.27.2) (2026-09-03)

### Improvements

* **openapi:** rename ENABLE_IMAGES to IMAGES_ENABLED ([#195](https://github.com/inference-gateway/schemas/issues/195)) ([3529212](https://github.com/inference-gateway/schemas/commit/35292122cf38b9571b939f6fa7655b4329259ae6))

### Misc

* bump flox deps ([e20b519](https://github.com/inference-gateway/schemas/commit/e20b5192045a857fd185e04d7e9ea8b93452e6bc))

### Continuous Integration

* **claude:** centralize claude.yml via reusable workflow ([#194](https://github.com/inference-gateway/schemas/issues/194)) ([4856d83](https://github.com/inference-gateway/schemas/commit/4856d835976598fb53dc447a7d86cfc0b2b51fb0))

## [0.27.1](https://github.com/inference-gateway/schemas/compare/v0.27.0...v0.27.1) (2026-09-01)

### Bug Fixes

* **openapi:** correct punctuation in description of model input/output modalities ([85e7734](https://github.com/inference-gateway/schemas/commit/85e7734cc459771cc0ef97ea08a4f3451f20f767))

## [0.27.0](https://github.com/inference-gateway/schemas/compare/v0.26.0...v0.27.0) (2026-09-01)

### Features

* **openapi:** add language field to CreateSpeechRequest ([#193](https://github.com/inference-gateway/schemas/issues/193)) ([65f4969](https://github.com/inference-gateway/schemas/commit/65f49697d24b5c17e332197b177fba36fc72b7b1))

## [0.26.0](https://github.com/inference-gateway/schemas/compare/v0.25.0...v0.26.0) (2026-08-31)

### Features

* **openapi:** rename ENABLE_AUDIO to AUDIO_ENABLED and add local speech engine config ([#191](https://github.com/inference-gateway/schemas/issues/191)) ([376d4f7](https://github.com/inference-gateway/schemas/commit/376d4f79b0472a23b9187615fec47a00af78ff8c)), closes [inference-gateway/schemas#190](https://github.com/inference-gateway/schemas/issues/190), references [inference-gateway/inference-gateway#574](https://github.com/inference-gateway/inference-gateway/issues/574)

## [0.25.0](https://github.com/inference-gateway/schemas/compare/v0.24.0...v0.25.0) (2026-08-31)

### Features

* **openapi:** Add reference_audio voice cloning field and llamacpp speech endpoint ([#187](https://github.com/inference-gateway/schemas/issues/187)) ([77f8fde](https://github.com/inference-gateway/schemas/commit/77f8fde02f8386b506d860f10aa7f433ed3906e7)), references [cli#1118](https://github.com/cli/issues/1118)

## [0.24.0](https://github.com/inference-gateway/schemas/compare/v0.23.0...v0.24.0) (2026-08-31)

### Features

* **openapi:** add ENABLE_AUDIO config and speech endpoint to Endpoints schema ([#186](https://github.com/inference-gateway/schemas/issues/186)) ([dfbebdf](https://github.com/inference-gateway/schemas/commit/dfbebdf9976cd4b20b3cfc449391e7855ce1c058))

## [0.23.0](https://github.com/inference-gateway/schemas/compare/v0.22.0...v0.23.0) (2026-08-30)

### Features

* **openapi:** add /audio/speech operation mirroring the OpenAI API ([#185](https://github.com/inference-gateway/schemas/issues/185)) ([e9532a0](https://github.com/inference-gateway/schemas/commit/e9532a035b171f76cd7a7305d31285cf126f6ada))

### Misc

* **deps:** bump claude-code 2.1.201 -> 2.1.238 ([#181](https://github.com/inference-gateway/schemas/issues/181)) ([5cac095](https://github.com/inference-gateway/schemas/commit/5cac095f86802aa3cc40d47051f2083b07bb8021))
* **deps:** bump infer CLI v0.155.0 -> v0.164.0 ([#180](https://github.com/inference-gateway/schemas/issues/180)) ([995ad3e](https://github.com/inference-gateway/schemas/commit/995ad3e8e144d00fcbe00839ca4cd32c01e14704))
* **deps:** bump infer CLI v0.164.0 -> v0.183.0 ([#183](https://github.com/inference-gateway/schemas/issues/183)) ([c2567aa](https://github.com/inference-gateway/schemas/commit/c2567aadeb8ba851ede5bc53fa41292f82f9402e))

### Continuous Integration

* **claude:** centralize claude.yml via reusable workflow ([#182](https://github.com/inference-gateway/schemas/issues/182)) ([4ef96bd](https://github.com/inference-gateway/schemas/commit/4ef96bd058c2967c31453073ac3b1bbd14d60d83))

## [0.22.0](https://github.com/inference-gateway/schemas/compare/v0.21.1...v0.22.0) (2026-08-05)

### Features

* **openapi:** restructure Model modalities into nested input/output object ([#179](https://github.com/inference-gateway/schemas/issues/179)) ([66b5a7c](https://github.com/inference-gateway/schemas/commit/66b5a7cb4ce9c90448b5ca95bf927c4810b52ea9))

## [0.21.1](https://github.com/inference-gateway/schemas/compare/v0.21.0...v0.21.1) (2026-08-04)

### Improvements

* update default server host in openapi.yaml ([76ac6e4](https://github.com/inference-gateway/schemas/commit/76ac6e46413906735b48380160ce8d0d0eb00453))

## [0.21.0](https://github.com/inference-gateway/schemas/compare/v0.20.0...v0.21.0) (2026-08-04)

### Features

* **openapi:** replace vision boolean with modalities enum on Model schema ([#178](https://github.com/inference-gateway/schemas/issues/178)) ([6fc67d1](https://github.com/inference-gateway/schemas/commit/6fc67d10a964c28bb5eef973df044e47210378a3))

## [0.20.0](https://github.com/inference-gateway/schemas/compare/v0.19.1...v0.20.0) (2026-08-04)

### Features

* **openapi:** add vision field to Model schema, remove supports_vision from provider configs ([#177](https://github.com/inference-gateway/schemas/issues/177)) ([961d967](https://github.com/inference-gateway/schemas/commit/961d967d3b9c12af69c2135b9666aef2d5aab25b))

## [0.19.1](https://github.com/inference-gateway/schemas/compare/v0.19.0...v0.19.1) (2026-08-01)

### Bug Fixes

* include images edits and variations endpoints in ENABLE_IMAGES description ([#175](https://github.com/inference-gateway/schemas/issues/175)) ([f935318](https://github.com/inference-gateway/schemas/commit/f93531877aeff0ba0cfe04ec63a8fb6686ad6bdc))

### Continuous Integration

* **claude:** centralize claude.yml via reusable workflow ([#174](https://github.com/inference-gateway/schemas/issues/174)) ([d89b8e4](https://github.com/inference-gateway/schemas/commit/d89b8e4b831908e2da1a7f4e7642129338e3392b))

## [0.19.0](https://github.com/inference-gateway/schemas/compare/v0.18.1...v0.19.0) (2026-08-01)

### Features

* **openapi:** add /images/edits and /images/variations endpoints ([#173](https://github.com/inference-gateway/schemas/issues/173)) ([d41828d](https://github.com/inference-gateway/schemas/commit/d41828d0b010d0ce42ba700829ea384df4dcf3aa))

## [0.18.1](https://github.com/inference-gateway/schemas/compare/v0.18.0...v0.18.1) (2026-07-31)

### Bug Fixes

* **config:** restore enable_images x-config entry dropped in v0.18.0 ([#172](https://github.com/inference-gateway/schemas/issues/172)) ([f0c351d](https://github.com/inference-gateway/schemas/commit/f0c351dba574f548de670f3665a001d03a51311b))

## [0.18.0](https://github.com/inference-gateway/schemas/compare/v0.17.0...v0.18.0) (2026-07-31)

### Features

* **openapi:** add ImageSize enum for image generation sizes ([#170](https://github.com/inference-gateway/schemas/issues/170)) ([caae6cb](https://github.com/inference-gateway/schemas/commit/caae6cbe1252b22a28342d8506eac6a57f0881ae))

### Misc

* **deps:** bump infer CLI v0.153.1 -> v0.155.0 ([#168](https://github.com/inference-gateway/schemas/issues/168)) ([d691fd9](https://github.com/inference-gateway/schemas/commit/d691fd99b3530df4fe63f3a414676069be514cd4))

### Continuous Integration

* **claude:** centralize claude.yml via reusable workflow ([#169](https://github.com/inference-gateway/schemas/issues/169)) ([cddf0fb](https://github.com/inference-gateway/schemas/commit/cddf0fbf0eaf3a6e707adbf1aa058971502a073f))

## [0.17.0](https://github.com/inference-gateway/schemas/compare/v0.16.0...v0.17.0) (2026-07-31)

### Features

* **config:** add MCP_TOOL_MODE to x-config ([#166](https://github.com/inference-gateway/schemas/issues/166)) ([0ac0a2d](https://github.com/inference-gateway/schemas/commit/0ac0a2d92ccc648b297ee622393f66eaef46623d))
* **openapi:** add Images API schemas and endpoint ([#165](https://github.com/inference-gateway/schemas/issues/165)) ([0673f03](https://github.com/inference-gateway/schemas/commit/0673f032b371599601a1e7e1875d81ccf99fc606))

### Misc

* **mcp:** sync MCP schema ([#163](https://github.com/inference-gateway/schemas/issues/163)) ([12865d7](https://github.com/inference-gateway/schemas/commit/12865d7f83a7452531f639da1a1ed654b8222a0a))

### Continuous Integration

* **claude:** centralize claude.yml via reusable workflow ([#162](https://github.com/inference-gateway/schemas/issues/162)) ([1b4c3d4](https://github.com/inference-gateway/schemas/commit/1b4c3d4681e810d2006fc445b072f9c4e7338cbd))

## [0.16.0](https://github.com/inference-gateway/schemas/compare/v0.15.3...v0.16.0) (2026-07-28)

### Features

* **openapi:** add output_config effort to CreateMessagesRequest ([#161](https://github.com/inference-gateway/schemas/issues/161)) ([8781701](https://github.com/inference-gateway/schemas/commit/8781701113d589dc1021a4ef0a915efbdf7d3d94))

### Improvements

* change commits to lowercase for consistency ([abacc20](https://github.com/inference-gateway/schemas/commit/abacc20b7dd3be72931acfaa85eff11e793d1cb9))

### Misc

* Sync MCP schema ([#160](https://github.com/inference-gateway/schemas/issues/160)) ([a361f44](https://github.com/inference-gateway/schemas/commit/a361f44b4d960fe49e3976ff0d6a869459b3c925))

## [0.15.3](https://github.com/inference-gateway/schemas/compare/v0.15.2...v0.15.3) (2026-07-28)

### Bug Fixes

* **release:** add refactor type to release notes under Improvements section ([#159](https://github.com/inference-gateway/schemas/issues/159)) ([f8be2ce](https://github.com/inference-gateway/schemas/commit/f8be2ce7f85ced394a781f43134d95438abc4f10))

## [0.15.2](https://github.com/inference-gateway/schemas/compare/v0.15.1...v0.15.2) (2026-07-28)

## [0.15.1](https://github.com/inference-gateway/schemas/compare/v0.15.0...v0.15.1) (2026-07-28)

## [0.15.0](https://github.com/inference-gateway/schemas/compare/v0.14.0...v0.15.0) (2026-07-27)

### Features

* **openapi:** add guardrails x-config section ([#156](https://github.com/inference-gateway/schemas/issues/156)) ([3396efb](https://github.com/inference-gateway/schemas/commit/3396efb5d8e18f783121e1a4b17ac10805f68c79))

## [0.14.0](https://github.com/inference-gateway/schemas/compare/v0.13.0...v0.14.0) (2026-07-27)

### Features

* **openapi:** add server max_request_body_size setting ([#153](https://github.com/inference-gateway/schemas/issues/153)) ([8640b13](https://github.com/inference-gateway/schemas/commit/8640b1313d087e46c26348d8680a4a2de3c75452))

### Bug Fixes

* **ci:** correct maintainer app ID reference in sync-downstream workflow ([d35b256](https://github.com/inference-gateway/schemas/commit/d35b256481b6521ceb3d97b2a883c2c84e7fd5d5))
* **ci:** update maintainer app ID to client ID in workflows and documentation ([bb7d397](https://github.com/inference-gateway/schemas/commit/bb7d39737fdc4b1e3decab6eec5b50878cce436b))

## [0.13.0](https://github.com/inference-gateway/schemas/compare/v0.12.0...v0.13.0) (2026-07-22)

### Features

* **openapi:** add routing config section (routing_enabled, routing_config_path) ([#147](https://github.com/inference-gateway/schemas/issues/147)) ([7529c8f](https://github.com/inference-gateway/schemas/commit/7529c8f481e6166ad1815b9042ffef93a9f9e8ab)), references [#490](https://github.com/inference-gateway/schemas/issues/490)

## [0.12.0](https://github.com/inference-gateway/schemas/compare/v0.11.1...v0.12.0) (2026-07-22)

### Features

* **openapi:** add telemetry tracing x-config entries ([#145](https://github.com/inference-gateway/schemas/issues/145)) ([5aa9349](https://github.com/inference-gateway/schemas/commit/5aa93497e57da634237cee498ce3690ff3ac6191)), references [#483](https://github.com/inference-gateway/schemas/issues/483)

## [0.11.1](https://github.com/inference-gateway/schemas/compare/v0.11.0...v0.11.1) (2026-07-21)

### Bug Fixes

* **openapi:** add x-enum-varnames to Messages API inline enums ([#143](https://github.com/inference-gateway/schemas/issues/143)) ([a7011e5](https://github.com/inference-gateway/schemas/commit/a7011e553e6771985e629a9cee89186e1fa13007))

## [0.11.0](https://github.com/inference-gateway/schemas/compare/v0.10.0...v0.11.0) (2026-07-21)

### Features

* **openapi:** add Anthropic Messages API (POST /v1/messages) endpoint ([#140](https://github.com/inference-gateway/schemas/issues/140)) ([f9ff6bc](https://github.com/inference-gateway/schemas/commit/f9ff6bc372e8bcac3d3321e69ccbe6a90b6d979d))

## [0.10.0](https://github.com/inference-gateway/schemas/compare/v0.9.0...v0.10.0) (2026-07-21)

### Features

* **openapi:** add subscription field to Pricing schema ([#138](https://github.com/inference-gateway/schemas/issues/138)) ([b18e6b8](https://github.com/inference-gateway/schemas/commit/b18e6b88f8c2a5dd292a303be23b2e562da0623d))

## [0.9.0](https://github.com/inference-gateway/schemas/compare/v0.8.0...v0.9.0) (2026-07-20)

### Features

* **openapi:** refactor include query param to typed enum array ([#136](https://github.com/inference-gateway/schemas/issues/136)) ([0b9f25a](https://github.com/inference-gateway/schemas/commit/0b9f25a1511c25b85e45afea8394f373fe6e4805))

## [0.8.0](https://github.com/inference-gateway/schemas/compare/v0.7.0...v0.8.0) (2026-07-20)

### Features

* **openapi:** add community to ContextWindow.source enum and sync Pricing.source ([#134](https://github.com/inference-gateway/schemas/issues/134)) ([dde94fb](https://github.com/inference-gateway/schemas/commit/dde94fba2c2a53ddfaccf67eeb6f71c38f117d9e))
* **openapi:** add context_window and pricing schemas with include query param ([#132](https://github.com/inference-gateway/schemas/issues/132)) ([3b26288](https://github.com/inference-gateway/schemas/commit/3b26288f91333f6c1f44143bedfd44fab2e5d1e9))

## [0.7.0](https://github.com/inference-gateway/schemas/compare/v0.6.3...v0.7.0) (2026-07-20)

### Features

* **openapi:** add prompt_tokens_details and completion_tokens_details to CompletionUsage ([#130](https://github.com/inference-gateway/schemas/issues/130)) ([92b88ee](https://github.com/inference-gateway/schemas/commit/92b88ee0b6a2b568e484bca9232118a85f966b7d))

## [0.6.3](https://github.com/inference-gateway/schemas/compare/v0.6.2...v0.6.3) (2026-07-19)

### Bug Fixes

* **openapi:** correct Z.AI base URL to https://api.z.ai/api/paas/v4 ([#129](https://github.com/inference-gateway/schemas/issues/129)) ([c9189a2](https://github.com/inference-gateway/schemas/commit/c9189a22b5d0e7bbf5127e758ce723c97e322a1b))
* **openapi:** use bearer auth for llamacpp provider ([#128](https://github.com/inference-gateway/schemas/issues/128)) ([eca157f](https://github.com/inference-gateway/schemas/commit/eca157f5bf55e0f227c02cc9d7b5c27959803bb9))

## [0.6.2](https://github.com/inference-gateway/schemas/compare/v0.6.1...v0.6.2) (2026-07-18)

### Bug Fixes

* **release:** add refactor type to trigger patch release ([#126](https://github.com/inference-gateway/schemas/issues/126)) ([d4dbaaf](https://github.com/inference-gateway/schemas/commit/d4dbaaf85afd3427444099866815ff947719d2e5))

## [0.6.1](https://github.com/inference-gateway/schemas/compare/v0.6.0...v0.6.1) (2026-07-18)

### Bug Fixes

* **llamacpp:** set auth_type to none and default port to 8080 ([#123](https://github.com/inference-gateway/schemas/issues/123)) ([95e9039](https://github.com/inference-gateway/schemas/commit/95e9039740e08eaf959f902479ca93533b0f9ad8))

## [0.6.0](https://github.com/inference-gateway/schemas/compare/v0.5.1...v0.6.0) (2026-07-18)

### Features

* **openapi:** add llamacpp provider definition ([#122](https://github.com/inference-gateway/schemas/issues/122)) ([3872a4b](https://github.com/inference-gateway/schemas/commit/3872a4bd97373ffe5d785323c69865c9ece0c884))

## [0.5.1](https://github.com/inference-gateway/schemas/compare/v0.5.0...v0.5.1) (2026-07-08)

### Bug Fixes

* **openapi:** Add NVIDIA and ZAI env vars to x-config providers section ([#113](https://github.com/inference-gateway/schemas/issues/113)) ([46864ea](https://github.com/inference-gateway/schemas/commit/46864eaf40074406e353f5b4196e7a0159d89fed))

## [0.5.0](https://github.com/inference-gateway/schemas/compare/v0.4.0...v0.5.0) (2026-07-08)

### Features

* **openapi:** Add Z-AI provider ([#107](https://github.com/inference-gateway/schemas/issues/107)) ([8f40daa](https://github.com/inference-gateway/schemas/commit/8f40daadc7eff47e28ce391f59ec5d102f69a556))

## [0.4.0](https://github.com/inference-gateway/schemas/compare/v0.3.1...v0.4.0) (2026-07-08)

### Features

* declare the anthropic-version header via extra_headers ([#106](https://github.com/inference-gateway/schemas/issues/106)) ([a5b9f1e](https://github.com/inference-gateway/schemas/commit/a5b9f1e5a7e706e306017d6e12454c0f933cac6c)), references [inference-gateway/inference-gateway#428](https://github.com/inference-gateway/inference-gateway/issues/428)
* **openapi:** Add /v1/responses endpoint schema ([#67](https://github.com/inference-gateway/schemas/issues/67)) ([92464fd](https://github.com/inference-gateway/schemas/commit/92464fd640497ab8dc4faa49b5edce9754f88c7b))

### Bug Fixes

* **ci:** release notes are not being generated ([d99ebbf](https://github.com/inference-gateway/schemas/commit/d99ebbf0b094b46184909ff980d3fd2d38ee58a5))

## [0.3.1](https://github.com/inference-gateway/schemas/compare/v0.3.0...v0.3.1) (2026-07-05)

## [0.3.0](https://github.com/inference-gateway/schemas/compare/v0.2.0...v0.3.0) (2026-07-04)

## [0.2.0](https://github.com/inference-gateway/schemas/compare/v0.1.0...v0.2.0) (2026-06-18)

### Features

* **openapi:** Add MCP_INCLUDE_TOOLS/MCP_EXCLUDE_TOOLS config ([#79](https://github.com/inference-gateway/schemas/issues/79)) ([012b232](https://github.com/inference-gateway/schemas/commit/012b2328230e4ddae0df11b5150903d195c97c5c))
