import { describe, it, expect } from 'vitest';

describe('Project Deadzone Smoke Tests', () => {
  it('passes gen smoke', async () => {
    await import('./gen_smoke.js');
  });

  it('passes ai smoke', async () => {
    await import('./ai_smoke.js');
  });

  it('passes save smoke', async () => {
    await import('./save_smoke.js');
  });

  it('passes world integration', async () => {
    await import('./world_integration.js');
  });
});
