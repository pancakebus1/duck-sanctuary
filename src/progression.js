// Stage-based progression definitions & contextual pop-up funnel
export const TIERS = [
  { tier: 1, name: 'Rookie', minScore: 0, multiplier: 1, goalText: 'Reach 100 pts to unlock Tier 2' },
  { tier: 2, name: 'Challenger', minScore: 100, multiplier: 1.5, goalText: 'Reach 300 pts to unlock Daily Tasks' },
  { tier: 3, name: 'Veteran', minScore: 300, multiplier: 2, goalText: 'Reach 600 pts to unlock Leaderboards & Flocks' },
  { tier: 4, name: 'Elite', minScore: 600, multiplier: 3, goalText: 'Climb the Global Leaderboard & help your Flock!' },
];

export const STAGE_POPUPS = {
  welcome: {
    flag: 'seen_welcome',
    title: 'Welcome! Your First Goal',
    body: 'Earn 100 points to unlock Tier 2 and boost your multiplier. Tap Play to get started!',
    cta: "Let's Go",
  },
  tier2: {
    flag: 'seen_tier2',
    title: 'Tier 2 Unlocked!',
    body: 'Awesome start! You now earn 1.5x points. Hit 300 points next to unlock Daily Tasks.',
    cta: 'Keep Going',
  },
  dailies: {
    flag: 'seen_dailies',
    title: 'Daily Tasks Unlocked!',
    body: 'Check the Daily Tasks tab on the side to complete quick goals and claim bonus currency every day.',
    cta: 'Open Dailies',
  },
  social: {
    flag: 'seen_social',
    title: 'Leaderboards & Flocks Unlocked!',
    body: 'Compete globally for the top spot and join a Flock to finish group tasks for huge rewards.',
    cta: 'Explore Social',
  },
};

export function getTierForScore(score) {
  let current = TIERS[0];
  for (const t of TIERS) {
    if (score >= t.minScore) current = t;
  }
  return current;
}

export function getNextTier(score) {
  return TIERS.find((t) => t.minScore > score) || null;
}
