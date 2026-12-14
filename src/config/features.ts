/**
 * Feature switches (plan, rule 2.7).
 * Repeated-engagement mechanics are off by default: the AMF found that
 * gamification increases risk-taking. Turning one on is the owner's call.
 */
export const features = {
  loginStreaks: false,
  pushNotifications: false,
  sounds: false,
  rewardAnimations: false,
  typingIndicator: false,
} as const;
