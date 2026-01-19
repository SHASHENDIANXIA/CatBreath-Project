
import { HealthStatus } from './types';

export const BPM_THRESHOLDS = {
  NORMAL: { min: 18, max: 22, status: HealthStatus.NORMAL, color: '#cec9cf' },
  SLIGHTLY_HIGH: { min: 23, max: 25, status: HealthStatus.SLIGHTLY_HIGH, color: '#F7D9C4' },
  ALERT: { min: 26, max: 30, status: HealthStatus.ALERT, color: '#e09463' },
  ATTENTION: { min: 31, max: 100, status: HealthStatus.ATTENTION, color: '#6da5b3' },
};

export const MOCK_MEASUREMENTS = [
  { id: '1', bpm: 22, status: HealthStatus.NORMAL, date: 'Today, 08:30 AM', state: 'Resting' },
  { id: '2', bpm: 28, status: HealthStatus.ACTIVE, date: 'Oct 23, 09:15 PM', state: 'Active' },
  { id: '3', bpm: 21, status: HealthStatus.RELAXED, date: 'Oct 23, 07:45 AM', state: 'Resting' },
];

export const IMAGES = {
  LUNA_PORTRAIT: "https://lh3.googleusercontent.com/aida-public/AB6AXuA6IeH6csfwqIpL8XdHTw66Pc_SCi8KdeDgW775zpeXyQi2U4xD5jDChaoXTpNNoGn0lOu5txO24KiXk9MopnTVj-frB-HzZjLg5YX-2QDRR7oeagADUkhKOh_woRFRRC8Aj_6blMgI2H4zhsQ-6sKUO49fMlBj9Jb8fHmFrwEe0n6kVnG5PNG91Eitm7RZH3r4EYo3xs39SzIGmsh1qAWUfh0PZ-HV_j45llePd8Ian2yeX_-WrVCuZyh8OBMsUj5hsBuOCsLUE78",
  SLEEPING_CAT: "https://lh3.googleusercontent.com/aida-public/AB6AXuDkpw0s7gFXwhKQ6cyLn50sBHg-0WEIQsQTf2k0vl_lOjaBN3UcSH0H269U_5TpHsEsorZ2f5D2r6FeJBwaPEdtZSE7pmNi6LtSy5dAsD6y9Jq84lyBc75nkYkK5IvPDSyr-XOf5M7zaq2rQz8SNBxbdEmQiUF_2-i52fh_e13MRmkW4-buHHkHFa9ao57iSfpb8OUHVFk4nG5b9fIf4PhEwcRGKT3p-bY98lIHH-HutKUIOdgFkOvW-qaMYLACqydu9rLzXzryxEU",
  CAT_ILLUSTRATION: "https://lh3.googleusercontent.com/aida-public/AB6AXuADb39oqor5XgK0f-7-_b-f-N_WS7OHgv5Kot2OLlnP0dNHfBF0YgP72AGMCUTV3cbP_HWsIx59sjSFsXoUK9I2k8fo2n57oO4NltwEjBoUQgyP4Jtw3Ysyw9vzgd95YnMSsmIXnIadUbsvL7gs04sNtuL3LDd4OtshvGkt4iFez47XdUGApA3qu-pRylua3ESqgpa1oLD0t7uFTKwVbKwOWsS9fZdUmHA-wjKmox_y7VMMPAoFtpAzt20OGb5V_l6WSPYZ9ZIQZds",
  SIAMESE_CAT: "https://lh3.googleusercontent.com/aida-public/AB6AXuB0unV72lH1WCkulv2ArMREuIdtOyasC7CoM9-9DZ97RHVZkHlnA5S94HWlOl1Vviz9QfI9Gyet7cr94UXPyAlUVMaLGYnZu6wbhgwNsWSlIdNrMrxN0qThnaXiO122Qq0zqNTkft2gtDglb7uJ94UqZjilSd5DRoTzfG-vTqYtP1a3-HUeIImTwu5BtzQ3gHL4txBv18pYMxQ0A6YgG9Fe9oSq2AxFnLPOjpMLFrLPloixzHB5NIkdCdOPOUWej_nSpYKoXWzXiwE"
} as const;
