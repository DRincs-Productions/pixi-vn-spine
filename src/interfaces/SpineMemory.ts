import type SpineOptions from "@/interfaces/SpineOptions";
import type SpineSequenceOptions from "@/interfaces/SpineSequenceOptions";
import type { SpineSequencePlaybackOptions } from "@/interfaces/SpineSequenceOptions";
import type TrackMemory from "@/interfaces/TrackMemory";
import type {
    AdditionalPositionsExtensionProps,
    AnchorExtensionProps,
    CanvasBaseItemMemory,
    ListenerExtensionMemory,
} from "@drincs/pixi-vn";
import type { SpineOptions as SpineOptionsCore } from "@drincs/pixi-vn-spine/core";

interface MemoryCore
    extends Omit<
        SpineOptionsCore,
        | "skeletonData"
        | "cacheAsTexture"
        | "boundsArea"
        | "boundsProvider"
        | "cullArea"
        | "darkTint"
        | "hitArea"
        | "mask"
        | "onclick"
        | "onglobalmousemove"
        | "onglobalpointermove"
        | "onmousemove"
        | "onpointermove"
        | "onglobaltouchmove"
        | "ontouchmove"
        | "onmousedown"
        | "onmouseenter"
        | "onmouseleave"
        | "onmouseout"
        | "onmouseover"
        | "onmouseup"
        | "onmouseupoutside"
        | "onpointercancel"
        | "onpointerenter"
        | "onpointerdown"
        | "onpointerleave"
        | "onpointerout"
        | "onpointerover"
        | "onpointertap"
        | "onpointerup"
        | "onrightdown"
        | "onrightup"
        | "ontouchcancel"
        | "onRender"
        | "onpointerupoutside"
        | "onrightclick"
        | "onrightupoutside"
        | "ontap"
        | "ontouchendoutside"
        | "ontouchend"
        | "ontouchstart"
        | "onwheel"
        | "children"
        | "filters"
        | "parent"
        | "setMask"
        | "skeletonData"
    > {}
export default interface SpineMemory
    extends MemoryCore,
        CanvasBaseItemMemory,
        ListenerExtensionMemory,
        AdditionalPositionsExtensionProps,
        AnchorExtensionProps,
        Omit<SpineOptions, "scale" | "skin" | "animation"> {
    state: { tracks: (TrackMemory | null)[] };
    currentSkin?: string;
    sequenceTimelines: {
        [track: number]: {
            sequence: ([string, SpineSequenceOptions] | string)[];
            options: SpineSequencePlaybackOptions;
        };
    };
}
