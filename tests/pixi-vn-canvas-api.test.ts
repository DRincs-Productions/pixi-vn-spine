import { describe, expect, test } from "vitest";

/**
 * The ink handler calls these exit transitions on the real `@drincs/pixi-vn/canvas` module.
 * Other tests mock that module, so this one checks against the actual export to catch API moves
 * between Pixi'VN versions.
 */
describe("@drincs/pixi-vn/canvas exit transitions", () => {
    test.each(["removeWithDissolve", "removeWithFade", "moveOut", "zoomOut", "pushOut"])(
        "transitions.%s is a function",
        async (name) => {
            const { transitions } = await import("@drincs/pixi-vn/canvas");
            expect(typeof (transitions as unknown as Record<string, unknown>)[name]).toBe("function");
        },
    );
});
