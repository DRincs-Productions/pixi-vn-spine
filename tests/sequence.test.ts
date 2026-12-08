import { Spine } from "@/components";
import { expect, test, vi } from "vitest";

test("schedules skeletal animations in order using durations in seconds", async () => {
    const clearTrack = vi.fn();
    const spine = Object.assign(Object.create(Spine.prototype), {
        skeleton: { data: { findAnimation: () => ({ duration: 2 }) } },
        state: { tracks: [], clearTrack },
        sequenceTimelines: {},
        setAnimation: vi.fn(),
    }) as Spine;

    const timeline = spine.playSequence([["idle", { duration: 0.5 }], "jump"], { trackIndex: 0 });
    timeline.pause();
    expect(timeline.duration).toBe(2500);
    timeline.seek(100);
    expect(spine.setAnimation).toHaveBeenLastCalledWith("idle", expect.objectContaining({ trackIndex: 0 }));
    timeline.seek(600);
    expect(spine.setAnimation).toHaveBeenLastCalledWith("jump", expect.objectContaining({ trackIndex: 0 }));

    const finished = timeline.then();
    timeline.complete();
    await finished;
    expect(clearTrack).toHaveBeenCalledTimes(2);
});
