/**
 * Organization identity — edit this file to match your company.
 * Used across the internal admin app and public verification pages.
 */
export const brand = {
  company: {
    /** Full name shown on official verification and headers */
    legalName: "Meridian Collective Holdings",
    /** Short name for compact UI (nav, badges) */
    shortName: "Meridian",
    /** Owning unit / department for internal context */
    division: "Office of Records & Digital Trust",
  },
  product: {
    /** Internal product name */
    name: "CertVault",
    tagline: "Certificate issuance & verification",
    description:
      "Internal workspace for issuing credentials, QR verification, and scan analytics.",
  },
  publicVerify: {
    /** Shown on the public verification document */
    documentTitle: "Letter of award — verification details",
    /** Location line under the org name on verify */
    locationLine: "Headquarters · Corporate Registry Division",
  },
} as const;

export function pageTitle(suffix?: string) {
  const base = `${brand.product.name} · ${brand.company.shortName}`;
  return suffix ? `${suffix} · ${base}` : base;
}
