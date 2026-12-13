/**
 * Resolve display defaults without committing an edit. A provider may settle
 * after the source changed, even when it received an aborted signal.
 * @param {Document} document
 * @param {{ service: string, videoId: string, title?: string, duration?: string, cover?: string }} data
 * @param {EmbedPreviewOptions} config
 * @param {AbortController} controller
 * @param {() => boolean} ownsPlayer
 * @param {(value: { thumbnailUrl: string, title: string, duration: string }) => void} apply
 */
export function loadEmbedPreview(document: Document, data: {
    service: string;
    videoId: string;
    title?: string;
    duration?: string;
    cover?: string;
}, config: EmbedPreviewOptions, controller: AbortController, ownsPlayer: () => boolean, apply: (value: {
    thumbnailUrl: string;
    title: string;
    duration: string;
}) => void): Promise<void>;
export type EmbedPreview = {
    thumbnailUrl?: string;
    title?: string;
    duration?: string | number;
};
export type VimeoRequest = {
    service: "vimeo";
    videoId: string;
    url: string;
    signal: AbortSignal;
};
export type YouTubeRequest = {
    service: "youtube";
    videoId: string;
    url: string;
    signal: AbortSignal;
};
export type EmbedPreviewOptions = {
    /**
     * Custom Vimeo lookup. False disables all preview requests.
     */
    resolvePreview?: false | ((request: VimeoRequest) => Promise<EmbedPreview | null>);
    /**
     * Custom YouTube lookup, e.g. an application endpoint with duration.
     */
    resolveYouTubePreview?: false | ((request: YouTubeRequest) => Promise<EmbedPreview | null>);
    /**
     * Deadline for both providers in milliseconds.
     */
    previewTimeoutMs?: number;
};
