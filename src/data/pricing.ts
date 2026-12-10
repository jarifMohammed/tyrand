// Owner-supplied pricing and timeline ranges.
// Leave null/empty until real figures are confirmed; /pricing returns 404 while empty.

export interface PricingTier {
  projectType: string;
  typicalPriceRange: string;
  typicalTimeline: string;
  includes: string;
}

export interface EngagementModel {
  name: string;
  bestFor: string;
  description: string;
}

export const pricingTiers: PricingTier[] = [];

export const engagementModels: EngagementModel[] = [];
