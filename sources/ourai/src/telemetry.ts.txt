function LevenshteinDistance(s1: string, s2: string): number {
  const len1 = s1.length;
  const len2 = s2.length;
  const matrix: number[][] = [];

  for (let i = 0; i <= len1; i++) {
    matrix[i] = [i];
  }
  for (let j = 0; j <= len2; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= len1; i++) {
    for (let j = 1; j <= len2; j++) {
      if (s1[i - 1] === s2[j - 1]) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j] + 1,    // deletion
          matrix[i][j - 1] + 1,    // insertion
          matrix[i - 1][j - 1] + 1 // substitution
        );
      }
    }
  }
  return matrix[len1][len2];
}

/**
 * Calculates character-level Levenshtein similarity or token overlap,
 * whichever is higher, returning a percentage from 0 to 100.
 */
export function getProximityPercentage(prompt: string, condition: string): number {
  const p = prompt.toLowerCase().trim();
  const c = condition.toLowerCase().trim();
  if (!p || !c) return 0;

  // 1. Levenshtein ratio
  const distance = LevenshteinDistance(p, c);
  const maxLength = Math.max(p.length, c.length);
  const levRatio = maxLength === 0 ? 1 : 1 - distance / maxLength;

  // 2. Token overlap ratio (word-level matching)
  const pTokens = new Set(p.split(/[^a-zA-Z0-9_]+/).filter(Boolean));
  const cTokens = new Set(c.split(/[^a-zA-Z0-9_]+/).filter(Boolean));
  
  if (cTokens.size === 0) return 0;

  let intersectionCount = 0;
  cTokens.forEach(token => {
    if (pTokens.has(token)) intersectionCount++;
  });
  
  const tokenRatio = intersectionCount / cTokens.size;

  // Take the maximum of Levenshtein and Token overlap ratios
  const bestRatio = Math.max(levRatio, tokenRatio);
  return Math.min(Math.round(bestRatio * 100), 100);
}

/**
 * Calculates the current hint level and timings based on step initialization time.
 * T+15m: level 1 (leak hardware module identity)
 * T+30m: level 2 (leak logical anomaly/exception code)
 * T+60m: level 3 (leak obfuscated regex target)
 */
export function getHintLevelAndTiming(stepInitializedAtISO: string): {
  hint_level: number;
  seconds_active: number;
  time_to_next_hint: number;
} {
  const initTime = new Date(stepInitializedAtISO).getTime();
  const now = Date.now();
  const diffMs = now - initTime;
  const secondsActive = Math.max(0, Math.floor(diffMs / 1000));

  // Thresholds in seconds: 3 times a day at equal intervals (8h, 16h, 24h)
  const T1 = 8 * 60 * 60;  // 8 hours (28800s)
  const T2 = 16 * 60 * 60; // 16 hours (57600s)
  const T3 = 24 * 60 * 60; // 24 hours (86400s)

  let hintLevel = 0;
  let timeToNextHint = -1;

  if (secondsActive >= T3) {
    hintLevel = 3;
    timeToNextHint = -1;
  } else if (secondsActive >= T2) {
    hintLevel = 2;
    timeToNextHint = T3 - secondsActive;
  } else if (secondsActive >= T1) {
    hintLevel = 1;
    timeToNextHint = T2 - secondsActive;
  } else {
    hintLevel = 0;
    timeToNextHint = T1 - secondsActive;
  }

  return {
    hint_level: hintLevel,
    seconds_active: secondsActive,
    time_to_next_hint: timeToNextHint,
  };
}
