type SpineSequenceOptions = {
    /** How long this entry plays, in seconds. Defaults to the animation length. */
    duration?: number;
    /**
     * Whether the animation should loop. If true, the animation will loop indefinitely until changed.
     */
    loop?: boolean;
    /** Delay in seconds before this entry starts. */
    delay?: number;
};
/** Serializable options for a skeletal animation sequence. All durations are in seconds. */
export interface SpineSequencePlaybackOptions {
    trackIndex?: number;
    completeOnContinue?: boolean;
    delay?: number;
    duration?: number;
    loop?: boolean | number;
    loopDelay?: number;
    /** @deprecated Use loop. */
    repeat?: number;
    /** @deprecated Use loopDelay. */
    repeatDelay?: number;
    /** Legacy repeat direction, retained for loading saved sequences. */
    repeatType?: "loop" | "reverse" | "mirror";
}

export default SpineSequenceOptions;
