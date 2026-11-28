/**
 * Twitter/X card.
 *
 * X falls back to `og:image`, but declaring it explicitly keeps the tags
 * present for crawlers that read only the Twitter namespace, and lets the two
 * diverge later (X crops differently from LinkedIn).
 */
export {
  alt,
  contentType,
  default,
  size,
} from "./opengraph-image";
