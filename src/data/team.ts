// Owner-supplied team members and company facts.
// Leave empty until verified names, bios, photos (min 400px square), and facts are supplied.

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  photo: string;
  linkedin?: string;
}

export interface CompanyFact {
  label: string;
  value: string;
}

export const teamMembers: TeamMember[] = [];

export const companyFacts: CompanyFact[] = [];

// Optional Organization schema facts (only set once confirmed by owner)
export const foundingDate: string | undefined = undefined;
export const founders: { name: string; url?: string }[] = [];
