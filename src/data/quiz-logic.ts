import { neighborhoodProfiles, type NeighborhoodProfile, type LifestyleTag } from './neighborhood-profiles';

export type MoveType = 'buy' | 'rent' | 'unsure';
export type Timeline = 'asap' | '3-6months' | '6-12months' | 'browsing';
export type Commute = 'metro-only' | 'metro-car' | 'car' | 'bike-walk' | 'remote';

export interface QuizAnswers {
  moveType: MoveType;
  timeline: Timeline;
  budget: string;
  homeTypes: string[];
  lifestyle: string[];
  commute: Commute;
  commuteDestination?: string;
}

export interface NeighborhoodMatch {
  profile: NeighborhoodProfile;
  score: number;
  matchReasons: string[];
}

const BUY_BUDGET_RANGES: Record<string, { min: number; max: number }> = {
  'under-400k':  { min: 0,        max: 420000   },
  '400k-600k':   { min: 340000,   max: 640000   },
  '600k-900k':   { min: 520000,   max: 960000   },
  '900k-1.2m':   { min: 800000,   max: 1350000  },
  '1.2m-plus':   { min: 1100000,  max: Infinity },
};

const RENT_BUDGET_RANGES: Record<string, { min: number; max: number }> = {
  'under-1800':  { min: 0,     max: 1900  },
  '1800-2500':   { min: 1500,  max: 2700  },
  '2500-3500':   { min: 2200,  max: 3800  },
  '3500-plus':   { min: 3000,  max: Infinity },
};

function scoreBudget(profile: NeighborhoodProfile, answers: QuizAnswers): number {
  const { moveType, budget } = answers;
  if (budget === 'unsure' || !budget) return 0;

  if (moveType === 'buy' || moveType === 'unsure') {
    const range = BUY_BUDGET_RANGES[budget];
    if (!range) return 0;
    const price = profile.avgBuyPrice;
    if (price > range.max * 1.25) return -15;
    if (price < range.min * 0.75) return -5;
    if (price >= range.min && price <= range.max) return 6;
    return 2;
  }

  if (moveType === 'rent') {
    const range = RENT_BUDGET_RANGES[budget];
    if (!range) return 0;
    const rent = profile.avgRentMonthly;
    if (rent > range.max * 1.25) return -15;
    if (rent >= range.min && rent <= range.max) return 6;
    return 0;
  }

  return 0;
}

function scoreCommute(profile: NeighborhoodProfile, commute: Commute): number {
  const { metro, walkability } = profile;
  switch (commute) {
    case 'metro-only':
      if (metro === 'high') return 8;
      if (metro === 'medium') return 2;
      return -12;
    case 'metro-car':
      if (metro === 'high') return 5;
      if (metro === 'medium') return 4;
      return 1;
    case 'bike-walk':
      if (walkability === 'high') return 8;
      if (walkability === 'medium') return 2;
      return -8;
    case 'car':
      if (metro === 'low') return 2;
      return 0;
    case 'remote':
      return 0;
  }
}

function scoreLifestyle(profile: NeighborhoodProfile, lifestyle: string[]): number {
  return lifestyle.reduce((acc, tag) => {
    return profile.tags.includes(tag as LifestyleTag) ? acc + 4 : acc;
  }, 0);
}

function scoreHomeType(profile: NeighborhoodProfile, homeTypes: string[]): number {
  if (homeTypes.length === 0 || homeTypes.includes('no-preference')) return 0;
  return homeTypes.reduce((acc, t) => {
    const mapped = t === 'apartment' ? 'condo' : t;
    return profile.homeTypes.includes(mapped as never) ? acc + 2 : acc;
  }, 0);
}

function buildMatchReasons(
  profile: NeighborhoodProfile,
  answers: QuizAnswers,
): string[] {
  const reasons: string[] = [];

  // Lifestyle matches
  const lifestyleMap: Record<string, string> = {
    city:      'city energy',
    quiet:     'quiet streets',
    nightlife: 'nightlife & dining',
    family:    'family-friendly vibe',
    arts:      'arts & culture',
    modern:    'new construction',
  };
  const matchedLifestyle = answers.lifestyle.filter((t) =>
    profile.tags.includes(t as LifestyleTag),
  );
  if (matchedLifestyle.length > 0) {
    const labels = matchedLifestyle.map((t) => lifestyleMap[t] ?? t);
    reasons.push(`Matches your preference for ${labels.slice(0, 2).join(' and ')}.`);
  }

  // Commute
  if (answers.commute === 'metro-only' && profile.metro === 'high') {
    reasons.push('Multiple Metro lines run through here — no car needed.');
  } else if (answers.commute === 'bike-walk' && profile.walkability === 'high') {
    reasons.push('Walk Score 90+ — errands, restaurants, and coffee on foot.');
  } else if (answers.commute === 'metro-car' && profile.metro !== 'low') {
    reasons.push('Good Metro access plus parking when you need the car.');
  } else if (answers.commute === 'remote') {
    reasons.push('Great neighborhood to live in when commuting is off the table.');
  }

  // Budget
  const isBuy = answers.moveType !== 'rent';
  const price = isBuy ? profile.avgBuyPrice : profile.avgRentMonthly;
  const label = isBuy
    ? `$${(price / 1000).toFixed(0)}k avg`
    : `$${price.toLocaleString()}/mo avg`;
  if (answers.budget && answers.budget !== 'unsure') {
    const range = isBuy ? BUY_BUDGET_RANGES[answers.budget] : RENT_BUDGET_RANGES[answers.budget];
    if (range && price >= range.min && price <= range.max) {
      reasons.push(`Fits your budget — ${label}.`);
    }
  }

  // Fallback
  if (reasons.length === 0) {
    reasons.push(profile.description);
  }

  return reasons.slice(0, 3);
}

export function matchNeighborhoods(answers: QuizAnswers): NeighborhoodMatch[] {
  const scored = neighborhoodProfiles.map((profile) => {
    const score =
      scoreBudget(profile, answers) +
      scoreCommute(profile, answers.commute) +
      scoreLifestyle(profile, answers.lifestyle) +
      scoreHomeType(profile, answers.homeTypes);

    return { profile, score, matchReasons: buildMatchReasons(profile, answers) };
  });

  return scored.sort((a, b) => b.score - a.score).slice(0, 3);
}

export function buildShareableUrl(matches: NeighborhoodMatch[]): string {
  const keys = matches.map((m) => encodeURIComponent(m.profile.key)).join(',');
  return `/quiz/results?neighborhoods=${keys}`;
}
