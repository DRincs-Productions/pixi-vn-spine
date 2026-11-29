# Pixi'VN Spine 2D: setup

Part of the `pixi-vn-spine` skill — read `SKILL.md` (the index) first. Projects created with `npm create pixi-vn@latest add spine2d` are already set up as described here.

## Installation

In a project created with `create-pixi-vn`, use `npm create pixi-vn@latest add spine2d` (adds the dependency and the setup below). Otherwise install manually:

```npm
npm install @drincs/pixi-vn-spine
```

Peer dependencies: `@drincs/pixi-vn` (>= 1.5.13), `@esotericsoftware/spine-core` and
`@esotericsoftware/spine-pixi-v8` (^4.3.9). `@drincs/pixi-vn-ink` and `zod` are only needed for the
ink integration.

### Required: import the package in the entry file

Importing `@drincs/pixi-vn-spine` registers `Spine` in Pixi'VN's `RegisteredCanvasComponents` and
installs a `Game.addOnPreContinue` hook. Both are side effects of evaluating the module. If the
package is only imported inside lazily loaded code (code-split routes, dynamically imported labels),
a save that contains a `Spine` element can be loaded **before** registration happens, and restoring
it fails because `"Spine"` is unknown. Always add a side-effect import at the top of `main.ts`,
before `Game.init`:

```ts title="main.ts"
import "@drincs/pixi-vn-spine";
import { Game } from "@drincs/pixi-vn";

Game.init(body, {
    // ...
});
```

## Related

- `SKILL.md` (this skill's index) — using the component, checking your work.
- `pixi-vn` (core skill set, its `setup.md` file) — `Game.init` and the rest of the boot sequence.
