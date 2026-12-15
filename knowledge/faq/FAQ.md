# LUCI Core FAQ

**What is LUCI Core?**  
A separate Worker for skill instructions, reusable knowledge, retrieval and multi-provider AI tasks. It is not the main LUCI application.

**Where do skills live?**  
In the Git repository under `knowledge/skill/skill-<category>/`. Each skill has its own folder and a `SKILL.md` file.

**Where are FAQs and wiki pages stored?**  
Under `knowledge/faq/` and `knowledge/wiki/`. Indexes, structure rules and recently received operating instructions have their own folders too.

**How does LUCI use more than one AI?**  
The panel endpoint calls two or three selected providers concurrently and returns separate results. Consensus mode sends a request to two reviewers concurrently and then gives their responses to a third synthesizer.

**Does multi-AI mean multiple API keys?**  
Yes. Each provider needs its own API key configured as a secret on the Core Worker. Secrets are not stored in Git.

**Does Core execute scripts inside skills?**  
No. Skill files are instructions and reference material. The Worker does not execute imported scripts, shell commands or arbitrary code.

**Does Core replace the main LUCI Worker?**  
No. The main Worker remains the app entry point. It calls Core through a Service Binding when connected.

**What if an AI provider fails?**  
The panel returns an error for that provider and keeps the other providers' results. It does not silently change the selected model.
