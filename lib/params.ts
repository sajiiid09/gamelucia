/**
 * Cache Components needs at least one param set per dynamic route to validate
 * the build. When the CMS is empty, routes prerender this placeholder, which
 * renders the 404 page. See next/dist/docs/messages/empty-generate-static-params.md
 */
export const PLACEHOLDER = "__placeholder__";
export const orPlaceholder = <T extends Record<string, string>>(list: T[], placeholder: T): T[] => (list.length ? list : [placeholder]);
