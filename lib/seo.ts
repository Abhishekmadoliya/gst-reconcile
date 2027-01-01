export const SITE_URL = "https://www.taxsolver.in";
export const DEFAULT_OG_IMAGE_URL = `${SITE_URL}/og-image.jpg`;
export const DEFAULT_OG_IMAGE = {
  url: DEFAULT_OG_IMAGE_URL,
  width: 1200,
  height: 630,
  alt: "TaxSolver — GST Reconciliation & Tax Compliance Platform for India",
};

export function buildOgImage(alt?: string, customUrl?: string) {
  const url = customUrl
    ? customUrl.startsWith("http")
      ? customUrl
      : `${SITE_URL}${customUrl.startsWith("/") ? "" : "/"}${customUrl}`
    : DEFAULT_OG_IMAGE_URL;

  return {
    url,
    width: 1200,
    height: 630,
    alt: alt || DEFAULT_OG_IMAGE.alt,
  };
}
