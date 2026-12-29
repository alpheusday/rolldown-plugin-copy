export type {
    CopyEndEvent,
    CopyEndEventListener,
    CopyEvent,
    CopyEventListener,
    CopyStartEvent,
    CopyStartEventListener,
    ResolvedTarget,
    ResolvedTargetKind,
} from "#/@types/event";
export type { Options } from "#/@types/options";
export type {
    Target,
    TargetRename,
    TargetRenameOptions,
    TargetTransform,
    TargetTransformOptions,
    WriteFileData,
} from "#/@types/target";

export { copy, copy as default } from "#/plugins/copy";
