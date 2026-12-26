import { useEffect } from 'react';

const SITE_NAME = 'Boluwatife Omoloye | Full-Stack & AI Systems Specialist';
const DEFAULT_TITLE = 'Boluwatife Omoloye (Codex) — Full-Stack & AI Systems Specialist';
const DEFAULT_DESC =
  'Portfolio of Boluwatife Omoloye (Codex) — Full-Stack & AI Systems Specialist crafting high-performance interfaces, distributed architectures, and intelligent software.';
const DEFAULT_IMAGE = '/avatar.png';

/**
 * Lightweight dynamic SEO head manager without external dependencies.
 */
export default function SEO({
  title,
  description = DEFAULT_DESC,
  image = DEFAULT_IMAGE,
  type = 'website',
  canonical,
}) {
  useEffect(() => {
    // 1. Compute Full Page Title
    const fullTitle = title ? `${title} — ${SITE_NAME}` : DEFAULT_TITLE;
    document.title = fullTitle;

    // Helper to safely set or create meta elements
    const setMetaTag = (attributeName, attributeValue, contentValue) => {
      if (!contentValue) return;
      let el = document.querySelector(`meta[${attributeName}="${attributeValue}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attributeName, attributeValue);
        document.head.appendChild(el);
      }
      el.setAttribute('content', contentValue);
    };

    // Absolute URL for share image
    const fullImageUrl =
      image.startsWith('http://') || image.startsWith('https://')
        ? image
        : `${window.location.origin}${image.startsWith('/') ? '' : '/'}${image}`;

    const currentUrl = canonical || window.location.href;

    // 2. Standard Meta
    setMetaTag('name', 'description', description);

    // 3. Open Graph
    setMetaTag('property', 'og:title', fullTitle);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:type', type);
    setMetaTag('property', 'og:image', fullImageUrl);
    setMetaTag('property', 'og:url', currentUrl);

    // 4. Twitter Card
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', fullTitle);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', fullImageUrl);

    // 5. Canonical Link
    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', currentUrl);
  }, [title, description, image, type, canonical]);

  return null;
}
