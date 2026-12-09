/**
 * Prints schema.org JSON-LD for search and answer engines (4 Dec 2026). Server-rendered, so it is in the HTML every
 * crawler fetches; a few KB of text, nothing visible, nothing to run. `<` is escaped so the JSON can never close the tag.
 */
export function JsonLd({ data }: { data: unknown }) {
    const json = JSON.stringify(data).replace(/</g, "\\u003c");
    return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
