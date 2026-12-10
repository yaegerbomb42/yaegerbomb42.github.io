// EVERGROVE §11: Day/Night Cycle (20 real min), Seasons (14 days ea), & Weather
export type Season = 'spring' | 'summer' | 'autumn' | 'winter';
export type WeatherType = 'clear' | 'partly_cloudy' | 'rain' | 'thunderstorm' | 'mist' | 'snow';

export class TimeSystem {
  // Day length in real seconds (default 20 min = 1200 seconds)
  public static readonly DAY_LENGTH_SECONDS = 1200;
  public static readonly DAYS_PER_SEASON = 14;

  // In-game time represented as decimal hours (0.0 to 24.0)
  // §1.1 Opening Rule: Game starts at 15:00 (Golden hour)
  public timeOfDay: number = 15.0;
  public dayCount: number = 1;
  public currentSeason: Season = 'spring';
  public currentWeather: WeatherType = 'clear';

  public update(deltaRealSeconds: number): void {
    // 24 hours per 1200 real seconds = 0.02 hours per real second
    const hoursElapsed = (deltaRealSeconds / TimeSystem.DAY_LENGTH_SECONDS) * 24.0;
    this.timeOfDay += hoursElapsed;

    if (this.timeOfDay >= 24.0) {
      this.timeOfDay -= 24.0;
      this.advanceDay();
    }
  }

  public advanceDay(): void {
    this.dayCount++;
    const seasonIndex = Math.floor((this.dayCount - 1) / TimeSystem.DAYS_PER_SEASON) % 4;
    const seasons: Season[] = ['spring', 'summer', 'autumn', 'winter'];
    this.currentSeason = seasons[seasonIndex];
  }

  // Returns daylight intensity from 0.0 (midnight) to 1.0 (noon)
  public getSunIntensity(): number {
    // Sun rises at 06:00, peaks at 12:00, sets at 18:00
    if (this.timeOfDay < 5.0 || this.timeOfDay > 19.0) {
      return 0.05; // Night starlight / moonlight
    }
    const normalized = Math.sin(((this.timeOfDay - 5.0) / 14.0) * Math.PI);
    return Math.max(0.05, normalized);
  }

  public isGoldenHour(): boolean {
    return (this.timeOfDay >= 15.0 && this.timeOfDay <= 17.5);
  }

  public isNight(): boolean {
    return (this.timeOfDay >= 19.5 || this.timeOfDay <= 5.0);
  }

  public getFormattedTime(): string {
    const hours = Math.floor(this.timeOfDay);
    const minutes = Math.floor((this.timeOfDay - hours) * 60);
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
  }
}
