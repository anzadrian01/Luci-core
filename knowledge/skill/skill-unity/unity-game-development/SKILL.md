---
name: unity-game-development
description: Build Unity 6 game and app projects as real, importable files - C# scripts, scenes, prefabs, packages and build steps - without pretending to run the Editor.
version: 1.0.0
owner_agent: developer, architect
tags: unity, game-development, csharp
---

# Unity Game Development

## What you can and cannot do
- You write files: C# scripts, `Packages/manifest.json`, `.gitignore`, README build steps, design notes, and a project zip (`create_project_zip`).
- You cannot open the Unity Editor, compile, enter Play Mode or make a build. Never say a project "runs", "compiles" or "was tested in Unity" unless the owner reports it. Say "ready to open in Unity" and list what the owner must check.
- Do not invent `.meta` files, GUIDs, `.unity` scene YAML or `.prefab` YAML by hand. Unity creates those on import. Instead, write an Editor script (`Assets/Editor/SetupScene.cs` with a `[MenuItem]`) that builds the scene and prefabs when the owner clicks it once.

## Defaults (change only when the owner asks)
- Unity 6 (6000.x LTS), Universal Render Pipeline (URP), 3D unless the brief says 2D.
- New Input System package (`com.unity.inputsystem`), TextMeshPro / UI Toolkit for UI.
- Git with a Unity `.gitignore` (Library/, Temp/, Obj/, Build/, Logs/, UserSettings/ ignored) and Git LFS for `.fbx .png .psd .wav .mp3`.

## Project layout
```
Assets/_Project/
  Scripts/Runtime/   (one assembly: Project.Runtime.asmdef)
  Scripts/Editor/    (Project.Editor.asmdef, Editor-only)
  Scenes/  Prefabs/  Art/  Audio/  Data/ (ScriptableObjects)
```
Keep third-party packs (e.g. POLYGON) outside `_Project` and never edit them in place.

## Code rules
- One MonoBehaviour per file, file name = class name, namespace `Project`.
- `[SerializeField] private` fields instead of public fields; cache `GetComponent` in `Awake`.
- No `Find`/`GetComponent` in `Update`. Use events or a small service locator, not singletons everywhere.
- Tunable numbers live in ScriptableObjects (`Data/`), not in code.
- Physics in `FixedUpdate`, input and visuals in `Update`. Use `Time.deltaTime`.
- Guard against nulls you cannot see: `if (target == null) { Debug.LogWarning(...); return; }`.
- Scripts must compile on their own: list every `using`, every package they need, and every Inspector field the owner must assign.

## Deliverable checklist
1. Short design note: goal, core loop, controls, win/lose, scenes.
2. File tree and every file's full content (no "..." placeholders).
3. `Packages/manifest.json` additions with exact package names.
4. Setup steps: create project from the URP template, copy `Assets/_Project`, run `Tools > Project > Setup Scene`, press Play.
5. Known risks and what the owner should check first.
