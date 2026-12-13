/**
 * Embed block renderer — uses shared buildPlayer() for identical DOM structure.
 * Data: { service, videoId, caption?, cover?, title?, duration? }
 * @param {string} classPrefix
 * @param {Record<string, import('@shelamkoff/rector-model/shared/localeTypes.js').LocaleValue>} locale
 * @param {import('../../../shared/embedPreview.js').EmbedPreviewOptions} [options]
 * @returns {import('@shelamkoff/rector-model/renderer/runtimeTypes.js').BlockRendererDefinition<import('@shelamkoff/rector-model/shared/blockDataTypes.js').EmbedBlock>}
 */
export function createEmbedRenderer(classPrefix: string, locale: Record<string, import("@shelamkoff/rector-model/shared/localeTypes.js").LocaleValue>, options?: import("../../../shared/embedPreview.js").EmbedPreviewOptions): import("@shelamkoff/rector-model/renderer/runtimeTypes.js").BlockRendererDefinition<import("@shelamkoff/rector-model/shared/blockDataTypes.js").EmbedBlock>;
