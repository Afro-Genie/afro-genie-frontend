import { afterEach, describe, expect, it, vi } from 'vitest';

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.resetModules();
});

describe('staging API routing', () => {
  it('uses the Vercel proxy for API and upload URLs even with a stale API env value', async () => {
    vi.stubEnv('VITE_API_URL', 'https://afro-genie-backend-production.up.railway.app/api');
    vi.stubGlobal('window', {
      location: {
        hostname: 'afro-genie-staging.vercel.app',
        protocol: 'https:',
      },
    });

    const { API_BASE_URL, toApiUrl, toMediaUrl } = await import('../lib/apiBase');

    expect(API_BASE_URL).toBe('/api');
    expect(toApiUrl('/api/health')).toBe('/api/health');
    expect(toMediaUrl('https://afro-genie-backend-production-01127e3c.up.railway.app/uploads/track.mp3'))
      .toBe('/uploads/track.mp3');
  });
});
