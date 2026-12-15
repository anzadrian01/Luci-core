# Recent Instruction — 2026-12-15

LUCI's reusable knowledge must be separated into dedicated folders for skills, FAQs, wiki pages, indexes, structure rules and recent instructions. Skills must be broken down further by category, using independent folders such as `skill-coding` and `skill-office`.

Skill and knowledge execution must run on the separate `luci-core` Worker sourced from the `anzadrian01/Luci-core` GitHub repository. The Core service must support multiple API providers and allow LUCI to use two or three AI models together.

The main `offic8luci` Worker remains the primary LUCI application. Core integration must be additive and must not replace or disrupt existing application behavior.
