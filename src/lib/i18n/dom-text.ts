export interface TranslationBaseline { source: string; rendered: string }

/** Track React edits separately from our DOM writes, including language changes. */
export function resolveTranslationSource(current: string, previous?: TranslationBaseline): string {
  return previous && current === previous.rendered ? previous.source : current;
}