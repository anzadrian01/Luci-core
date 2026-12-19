---
name: unity-review
description: Inspector checklist for reviewing Unity C# code and project plans before the owner opens them in Unity.
version: 1.0.0
owner_agent: inspector, developer
tags: unity, review, qa
---

# Unity Review (Inspector)

Review the files you were given against the Architect's contract. You cannot compile, so read carefully.

## Checklist
1. **Contract**: every file in the file tree exists, with the same class names and public methods.
2. **Compiles on its own**: each file has its `using` lines; class name = file name; no missing types; no Editor-only API (`UnityEditor`) outside `Editor/` folders or `#if UNITY_EDITOR`.
3. **Packages**: every package the code uses (Input System, TextMeshPro, AI Navigation, Cinemachine) is in the manifest additions.
4. **Inspector fields**: every `[SerializeField]` the owner must assign is listed in the setup steps, or the Editor setup script assigns it.
5. **Runtime safety**: no `GetComponent`/`Find` in `Update`; null checks on references; no infinite loops in coroutines; physics in `FixedUpdate`.
6. **No fake Unity files**: no hand-written `.meta`, `.unity` or `.prefab` YAML; scenes are built by an Editor script.
7. **Honesty**: the result does not claim it was compiled, played or built.
8. **Completeness**: no "...", "TODO: implement" or placeholder methods in delivered files.

## Result format
- `PASS` with a one-line summary, or
- `FIX` followed by a numbered list: file path, line or method, what is wrong, the exact change.
Only list real problems; style preferences are not failures.
