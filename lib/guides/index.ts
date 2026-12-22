import type { Locale } from "@/lib/i18n";
import type { GuideDefinition } from "@/lib/guide-types";
import type { GuideKey } from "@/lib/guide-slugs";
import { agriculturalRegistrationGuide, indivisionGuide, melkiyaGuide, agrarianReformGuide } from "@/lib/guides/rural";
import { expropriationGuide, immatriculationGuide, oppositionGuide } from "@/lib/guides/property";
import { inheritanceGuide, taxDisputeGuide } from "@/lib/guides/tax-and-inheritance";
import { caveatGuide, dispossessionGuide, encroachmentGuide, ownershipClaimGuide, saleOthersPropertyGuide, shufaaGuide } from "@/lib/guides/land-disputes";
import { propertyCertificateGuide, conservatorySeizureGuide } from "@/lib/guides/property-protection";
import { soulaliyateGuide } from "@/lib/guides/soulaliyate";
import { preliminarySaleGuide, judicialAuctionGuide } from "@/lib/guides/real-estate-contracts";
import { realEstateTaxGuide } from "@/lib/guides/real-estate-tax";
import { leaseTerminationGuide, mandatoryBequestGuide, hiddenDefectsGuide, condominiumGuide } from "@/lib/guides/new-opportunities";
import { donationGuide } from "@/lib/guides/donation";
import { improveGuides } from "@/lib/guides/improvements";
import { correctLegalGuides } from "@/lib/guides/legal-corrections";
import { additionalDisputeGuides } from "@/lib/guides/additional-disputes";
import { enrichDisputes } from "@/lib/guides/dispute-enrichments";

const baseGuides: Record<GuideKey, GuideDefinition> = {
  ...additionalDisputeGuides,
  donation: donationGuide,
  leaseTermination: leaseTerminationGuide,
  mandatoryBequest: mandatoryBequestGuide,
  hiddenDefects: hiddenDefectsGuide,
  condominium: condominiumGuide,
  immatriculation: immatriculationGuide,
  expropriation: expropriationGuide,
  opposition: oppositionGuide,
  agrarianReform: agrarianReformGuide,
  indivision: indivisionGuide,
  melkiya: melkiyaGuide,
  "agricultural-registration": agriculturalRegistrationGuide,
  "tax-dispute": taxDisputeGuide,
  inheritance: inheritanceGuide,
  caveat: caveatGuide,
  shufaa: shufaaGuide,
  dispossession: dispossessionGuide,
  encroachment: encroachmentGuide,
  "sale-others-property": saleOthersPropertyGuide,
  "ownership-claim": ownershipClaimGuide,
  "property-certificate": propertyCertificateGuide,
  "conservatory-seizure": conservatorySeizureGuide,
  soulaliyate: soulaliyateGuide,
  preliminarySale: preliminarySaleGuide,
  realEstateTax: realEstateTaxGuide,
  judicialAuction: judicialAuctionGuide,
};

export const guides = enrichDisputes(correctLegalGuides(improveGuides(baseGuides)));

export function getGuideBySlug(locale: Locale, slug: string) {
  return Object.values(guides).find((guide) => guide.content[locale].slug === slug);
}
